import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { StrictMode } from 'react';
import { expect, it, vi } from 'vitest';
import App from './App';
import ErrorBoundary from './components/error-boundary/error-boundary.tsx';
import {
  forecastBody,
  gate,
  GEOCODING_BODY,
  jsonResponse,
  makeSavedLocation,
  mockFetch,
  pendingReply,
} from './test/fixtures.ts';

const STORAGE_KEY = 'weather-dashboard-locations';

function renderApp() {
  render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
  return userEvent.setup();
}

async function search(user: ReturnType<typeof userEvent.setup>, city: string) {
  await user.type(screen.getByLabelText('City'), city);
  await user.click(screen.getByRole('button', { name: 'Search' }));
}

it('renders the starting heading', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /weather dashboard/iu })).toBeInTheDocument();
});

it('starts with a hint and an empty saved list', () => {
  renderApp();
  expect(screen.getByText('Search for a city to see its current weather.')).toBeInTheDocument();
  expect(screen.getByText('No saved locations yet.')).toBeInTheDocument();
});

it('search, save, refetch and remove a city', async () => {
  const { opened, open } = gate();
  mockFetch({ geocoding: () => opened.then(() => jsonResponse(GEOCODING_BODY)) });
  const user = renderApp();

  await search(user, 'Paris');
  expect(screen.getByText('Loading weather for Paris…')).toBeInTheDocument();
  open();
  expect(await screen.findByRole('heading', { name: 'Paris' })).toBeInTheDocument();
  expect(screen.getByText('18.4°C')).toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: 'Save' }));
  expect(screen.getByRole('button', { name: 'Saved' })).toBeDisabled();
  const saved = within(
    screen.getByRole('heading', { name: 'Paris, Île-de-France, France' }).closest('li')!,
  );
  expect(saved.getByText('18.4 °C · Partly cloudy')).toBeInTheDocument();

  mockFetch({ forecast: jsonResponse(forecastBody({ temperature_2m: 4 })) });
  await user.click(saved.getByRole('button', { name: /^Refetch Paris/iu }));
  expect(await saved.findByText('4 °C · Partly cloudy')).toBeInTheDocument();

  await user.click(saved.getByRole('button', { name: /^Remove Paris/iu }));
  expect(screen.getByText('No saved locations yet.')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Save' })).toBeEnabled();
});

it('shows the real reason when a saved city fails to refetch', async () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([makeSavedLocation()]));
  mockFetch({ forecast: jsonResponse({}, 503) });
  const user = renderApp();

  await user.click(screen.getByRole('button', { name: /^Refetch Paris/iu }));
  expect(await screen.findByRole('alert')).toHaveTextContent(
    'The weather service is not responding properly. Please check your connection or try again later.',
  );
  expect(screen.getByText('18.4 °C · Partly cloudy')).toBeInTheDocument();
});

it('shows the error of a failed search', async () => {
  mockFetch({ geocoding: jsonResponse({ generationtime_ms: 0.1 }) });
  const user = renderApp();

  await search(user, 'Atlantis');
  expect(await screen.findByRole('alert')).toHaveTextContent(
    'No city found for "Atlantis". Check the spelling and try again.',
  );
});

it('only the latest search is shown', async () => {
  let call = 0;
  mockFetch({
    geocoding: (signal) =>
      call++ === 0 ? pendingReply(signal) : Promise.resolve(jsonResponse({ results: [] })),
  });
  const user = renderApp();

  await search(user, 'Paris');
  await search(user, 'Atlantis');

  expect(await screen.findByRole('alert')).toHaveTextContent('Atlantis');
  expect(screen.queryByText(/Loading weather/iu)).not.toBeInTheDocument();
});

it('restores saved locations after a reload', () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([makeSavedLocation()]));
  renderApp();
  expect(screen.getByText('18.4 °C · Partly cloudy')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /^Refetch Paris/iu })).toBeEnabled();
});

it('the crash test button shows the error screen, as in main.tsx', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  render(
    <StrictMode>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </StrictMode>,
  );
  const user = userEvent.setup();

  await user.click(screen.getByRole('button', { name: 'Trigger test error' }));
  expect(screen.getByRole('alert')).toHaveTextContent('Test error from CrashTestButton');

  await user.click(screen.getByRole('button', { name: 'Try again' }));
  expect(screen.getByRole('heading', { name: /weather dashboard/iu })).toBeInTheDocument();
});
