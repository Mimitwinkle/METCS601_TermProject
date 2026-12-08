import { render, screen } from '@testing-library/react';
import Homepage from './components/Homepage';

let originalApiKey;
let originalGeolocationDescriptor;
let originalFetch;

beforeEach(() => {
  originalApiKey = process.env.OPENWEATHER_API_KEY;
  originalFetch = global.fetch;
  originalGeolocationDescriptor = Object.getOwnPropertyDescriptor(
    navigator,
    'geolocation',
  );
});

afterEach(() => {
  if (originalApiKey === undefined) {
    delete process.env.OPENWEATHER_API_KEY;
  } else {
    process.env.OPENWEATHER_API_KEY = originalApiKey;
  }

  if (originalFetch === undefined) {
    delete global.fetch;
  } else {
    global.fetch = originalFetch;
  }

  if (originalGeolocationDescriptor) {
    Object.defineProperty(
      navigator,
      'geolocation',
      originalGeolocationDescriptor,
    );
  } else {
    delete navigator.geolocation;
  }
});

test('uses geolocation and OpenWeather geocoding to show the city', async () => {
  process.env.OPENWEATHER_API_KEY = 'test-openweather-api-key';
  const mockFetch = jest.fn().mockResolvedValue({
    ok: true,
    json: jest.fn().mockResolvedValue([{ name: 'Boston' }]),
  });
  global.fetch = mockFetch;

  const getCurrentPosition = jest.fn((onSuccess) =>
    onSuccess({
      coords: { latitude: 42.36, longitude: -71.06 },
    }),
  );
  Object.defineProperty(navigator, 'geolocation', {
    configurable: true,
    value: { getCurrentPosition },
  });

  render(<Homepage />);

  expect(
    await screen.findByText('Hello Boston, I’m Kelly.'),
  ).toBeInTheDocument();
  expect(mockFetch).toHaveBeenCalledWith(
    'https://api.openweathermap.org/geo/1.0/reverse?lat=42.36&lon=-71.06&limit=1&appid=test-openweather-api-key',
  );
});

test('logs that an OpenWeather API key is required', () => {
  delete process.env.OPENWEATHER_API_KEY;
  const getCurrentPosition = jest.fn();
  const consoleError = jest
    .spyOn(console, 'error')
    .mockImplementation(() => {});
  Object.defineProperty(navigator, 'geolocation', {
    configurable: true,
    value: { getCurrentPosition },
  });

  render(<Homepage />);

  expect(consoleError).toHaveBeenCalledWith(
    expect.stringContaining('OPENWEATHER_API_KEY'),
  );
  expect(getCurrentPosition).not.toHaveBeenCalled();
  consoleError.mockRestore();
});
