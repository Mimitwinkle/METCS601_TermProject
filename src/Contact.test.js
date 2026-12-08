import { fireEvent, render, screen } from '@testing-library/react';
import Contact from './components/Contact';

const endpoint = 'https://api.web3forms.com/submit';
let originalAccessKey;
let originalFetch;

beforeEach(() => {
  originalAccessKey = process.env.WEB3FORMS_ACCESS_KEY;
  originalFetch = global.fetch;
});

afterEach(() => {
  if (originalAccessKey === undefined) {
    delete process.env.WEB3FORMS_ACCESS_KEY;
  } else {
    process.env.WEB3FORMS_ACCESS_KEY = originalAccessKey;
  }

  if (originalFetch === undefined) {
    delete global.fetch;
  } else {
    global.fetch = originalFetch;
  }
});

test('submits the contact fields to Web3Forms', async () => {
  process.env.WEB3FORMS_ACCESS_KEY = 'test-access-key';
  const mockFetch = jest.fn().mockResolvedValue({
    ok: true,
    json: jest.fn().mockResolvedValue({ success: true }),
  });
  global.fetch = mockFetch;

  render(<Contact />);
  fireEvent.change(screen.getByLabelText(/^Subject/), {
    target: { value: 'Hello' },
  });
  fireEvent.change(screen.getByLabelText(/^First name/), {
    target: { value: 'Kelly' },
  });
  fireEvent.change(screen.getByLabelText(/^Last name/), {
    target: { value: 'Hills' },
  });
  fireEvent.change(screen.getByLabelText(/^Email address/), {
    target: { value: 'kellyy@bu.edu' },
  });
  fireEvent.change(screen.getByLabelText(/^Message/), {
    target: { value: 'A test message' },
  });
  fireEvent.submit(screen.getByRole('form', { name: 'Contact form' }));

  expect(
    await screen.findByText('Your message has been sent.'),
  ).toBeInTheDocument();
  expect(mockFetch).toHaveBeenCalledWith(
    endpoint,
    expect.objectContaining({ method: 'POST' }),
  );

  const formData = mockFetch.mock.calls[0][1].body;
  expect(formData.get('access_key')).toBe('test-access-key');
  expect(formData.get('name')).toBe('Kelly Hills');
  expect(formData.get('email')).toBe('kellyy@bu.edu');
  expect(formData.get('message')).toBe('A test message');
  expect(screen.getByLabelText(/^Message/)).toHaveValue('');
});

test('shows a configuration message when no access key is set', async () => {
  delete process.env.WEB3FORMS_ACCESS_KEY;
  global.fetch = jest.fn();

  render(<Contact />);
  fireEvent.submit(screen.getByRole('form', { name: 'Contact form' }));

  expect(screen.getByRole('status')).toHaveTextContent(/not configured yet/i);
  expect(global.fetch).not.toHaveBeenCalled();
});
