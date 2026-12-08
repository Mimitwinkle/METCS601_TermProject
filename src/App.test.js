import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

test('shows the homepage by default and navigates between portfolio pages', () => {
  render(<App />);
  const main = within(screen.getByRole('main'));
  expect(
    main.getByRole('heading', { name: 'Hello, I’m Kelly.' }),
  ).toBeInTheDocument();
  expect(
    main.getByRole('img', { name: 'Kelly in Glasgow' }),
  ).toBeInTheDocument();

  fireEvent.click(screen.getByRole('link', { name: 'About' }));

  expect(screen.getByRole('heading', { name: 'About Me' })).toBeInTheDocument();
  expect(
    screen.getByRole('img', { name: 'Kelly in the Cotswolds' }),
  ).toBeInTheDocument();
  expect(screen.queryByRole('img', { name: 'Kelly in Glasgow' })).toBeNull();

  fireEvent.click(screen.getByRole('link', { name: 'Gallery' }));

  expect(
    screen.getByRole('heading', { name: 'Biscuits and Gravy Gallery' }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole('img', {
      name: "Biscuits and gravy at Victoria's Diner",
    }),
  ).toBeInTheDocument();
  const instagramLink = screen.getByRole('link', {
    name: /@biscuits\.and\.gravy5942.*opens in a new tab/i,
  });
  expect(instagramLink).toHaveAttribute('target', '_blank');
  expect(instagramLink).toHaveAttribute('rel', 'noopener noreferrer');

  fireEvent.click(screen.getByRole('link', { name: 'Contact' }));

  expect(screen.getByRole('heading', { name: 'Contact' })).toBeInTheDocument();
});

test('opens a gallery image with its title on a detail page', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('link', { name: 'Gallery' }));
  fireEvent.click(
    screen.getByRole('link', { name: 'Biscuits and gravy at Barissica' }),
  );

  expect(
    screen.getByRole('heading', { name: 'Barissica' }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole('img', { name: 'Biscuits and gravy at Barissica' }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole('link', { name: 'Back to Gallery' }),
  ).toBeInTheDocument();
});
