import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test, vi } from 'vitest';
import type { SearchParameters } from '../../types/types.ts';
import SearchBar from './search-bar.tsx';

function renderSearchBar() {
  const onSearch = vi.fn<(search: SearchParameters) => void>();
  render(<SearchBar onSearch={onSearch} />);
  return {
    onSearch,
    user: userEvent.setup(),
    city: screen.getByLabelText('City'),
    units: screen.getByLabelText('Units'),
    button: screen.getByRole('button', { name: 'Search' }),
  };
}

test('shows the city field and metric units by default', () => {
  const { city, units } = renderSearchBar();
  expect(city).toHaveValue('');
  expect(city).toHaveAttribute('placeholder', 'e.g. Paris');
  expect(units).toHaveValue('metric');
  expect(screen.getAllByRole('option').map((option) => option.textContent)).toEqual([
    'Metric (°C)',
    'Imperial (°F)',
  ]);
});

test('the button is disabled until a city is typed', async () => {
  const { user, city, button } = renderSearchBar();
  expect(button).toBeDisabled();

  await user.type(city, '   ');
  expect(button).toBeDisabled();

  await user.type(city, 'Paris');
  expect(button).toBeEnabled();
});

test('searches for the trimmed city and clears the field', async () => {
  const { user, city, button, onSearch } = renderSearchBar();
  await user.type(city, '  Paris  ');
  await user.click(button);

  expect(onSearch).toHaveBeenCalledExactlyOnceWith({ city: 'Paris', units: 'metric' });
  expect(city).toHaveValue('');
  expect(button).toBeDisabled();
});

test('passes the chosen units and keeps them for the next search', async () => {
  const { user, city, units, onSearch } = renderSearchBar();
  await user.selectOptions(units, 'imperial');
  await user.type(city, 'Oslo{Enter}');
  expect(onSearch).toHaveBeenLastCalledWith({ city: 'Oslo', units: 'imperial' });
  expect(units).toHaveValue('imperial');

  await user.selectOptions(units, 'metric');
  await user.type(city, 'Rome{Enter}');
  expect(onSearch).toHaveBeenLastCalledWith({ city: 'Rome', units: 'metric' });
});

test('Enter in an empty field does not search', async () => {
  const { user, city, onSearch } = renderSearchBar();
  await user.type(city, ' {Enter}');
  expect(onSearch).not.toHaveBeenCalled();
});
