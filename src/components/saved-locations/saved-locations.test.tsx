import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test, vi } from 'vitest';
import {
  FETCHED_AT,
  forecastBody,
  makeSavedLocation,
  makeWeather,
  mockFetch,
} from '../../test/fixtures.ts';
import type { SavedLocation } from '../../types/types.ts';
import SavedLocations, { type ISavedLocationsProps } from './saved-locations.tsx';

function renderList(locations: SavedLocation[]) {
  const handlers = {
    onRefetch: vi.fn<ISavedLocationsProps['onRefetch']>(),
    onRemove: vi.fn<ISavedLocationsProps['onRemove']>(),
    onFetchSucceeded: vi.fn<ISavedLocationsProps['onFetchSucceeded']>(),
    onFetchFailed: vi.fn<ISavedLocationsProps['onFetchFailed']>(),
  };
  render(<SavedLocations locations={locations} {...handlers} />);
  return handlers;
}

const LABEL = 'Paris, Île-de-France, France (metric)';

test('says when nothing is saved', () => {
  renderList([]);
  expect(screen.getByRole('heading', { name: 'Saved locations' })).toBeInTheDocument();
  expect(screen.getByText('No saved locations yet.')).toBeInTheDocument();
  expect(screen.queryByRole('list')).not.toBeInTheDocument();
});

test('shows each location with its weather and update time', () => {
  renderList([
    makeSavedLocation(),
    makeSavedLocation({
      id: '3143244,metric',
      name: 'Oslo, Norway',
      weather: makeWeather({ temperature_2m: -3, weather_code: 71 }),
    }),
  ]);

  const items = screen.getAllByRole('listitem');
  expect(items).toHaveLength(2);
  expect(within(items[0]).getByRole('heading')).toHaveTextContent('Paris, Île-de-France, France');
  expect(within(items[0]).getByText('18.4 °C · Partly cloudy')).toBeInTheDocument();
  expect(within(items[1]).getByText('-3 °C · Light snow')).toBeInTheDocument();
  expect(
    within(items[0]).getByText(`Updated at ${new Date(FETCHED_AT).toLocaleString()}`),
  ).toBeInTheDocument();
});

test('shows the error of a failed location next to its last weather', () => {
  renderList([makeSavedLocation({ status: 'error', error: 'Network down' })]);
  expect(screen.getByRole('alert')).toHaveTextContent('Network down');
  expect(screen.getByText('18.4 °C · Partly cloudy')).toBeInTheDocument();
});

test('Refetch and Remove pass the location id', async () => {
  const user = userEvent.setup();
  const { onRefetch, onRemove } = renderList([makeSavedLocation()]);

  await user.click(screen.getByRole('button', { name: `Refetch ${LABEL}` }));
  expect(onRefetch).toHaveBeenCalledExactlyOnceWith('2988507,metric');

  await user.click(screen.getByRole('button', { name: `Remove ${LABEL}` }));
  expect(onRemove).toHaveBeenCalledExactlyOnceWith('2988507,metric');
});

test('a loading location fetches its weather and cannot be refetched', async () => {
  mockFetch();
  const { onFetchSucceeded, onFetchFailed } = renderList([
    makeSavedLocation({ status: 'loading' }),
  ]);

  const refetch = screen.getByRole('button', { name: `Loading… ${LABEL}` });
  expect(refetch).toBeDisabled();
  expect(screen.getByRole('button', { name: `Remove ${LABEL}` })).toBeEnabled();

  await waitFor(() => expect(onFetchSucceeded).toHaveBeenCalledTimes(1));
  expect(onFetchSucceeded).toHaveBeenCalledWith('2988507,metric', {
    ...forecastBody(),
    fetchedAt: expect.any(Number),
  });
  expect(onFetchFailed).not.toHaveBeenCalled();
});

test('a failed request is reported with its message', async () => {
  mockFetch({ forecast: new TypeError('Failed to fetch') });
  const { onFetchFailed } = renderList([makeSavedLocation({ status: 'loading' })]);

  await waitFor(() => expect(onFetchFailed).toHaveBeenCalledTimes(1));
  expect(onFetchFailed).toHaveBeenCalledWith(
    '2988507,metric',
    'The weather service is not responding properly. Please check your connection or try again later.',
  );
});
