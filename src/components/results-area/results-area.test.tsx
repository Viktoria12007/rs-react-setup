import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test, vi } from 'vitest';
import { makeReport, makeSavedLocation } from '../../test/fixtures.ts';
import type { ReportWeather, RequestState, SavedLocation } from '../../types/types.ts';
import ResultsArea from './results-area.tsx';

function renderResults(request: RequestState, locations: SavedLocation[] = []) {
  const onAdd = vi.fn<(report: ReportWeather) => void>();
  render(<ResultsArea request={request} locations={locations} onAdd={onAdd} />);
  return onAdd;
}

describe('ResultsArea', () => {
  test('idle: asks to search', () => {
    renderResults({ status: 'idle' });
    expect(screen.getByRole('heading', { name: 'Results' })).toBeInTheDocument();
    expect(screen.getByText('Search for a city to see its current weather.')).toBeInTheDocument();
  });

  test('loading: names the city', () => {
    renderResults({ status: 'loading', city: 'Paris' });
    expect(screen.getByText('Loading weather for Paris…')).toBeInTheDocument();
    expect(screen.queryByText(/Search for a city/iu)).not.toBeInTheDocument();
  });

  test('error: shows the message as an alert', () => {
    renderResults({ status: 'error', message: 'No city found' });
    expect(screen.getByRole('alert')).toHaveTextContent('No city found');
  });

  test('success: shows the card and saves the report', async () => {
    const report = makeReport();
    const onAdd = renderResults({ status: 'success', report });

    expect(screen.getByRole('heading', { name: 'Paris' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(onAdd).toHaveBeenCalledExactlyOnceWith(report);
  });

  test('success: a city saved in the same units is marked as saved', () => {
    renderResults({ status: 'success', report: makeReport() }, [makeSavedLocation()]);
    expect(screen.getByRole('button', { name: 'Saved' })).toBeDisabled();
  });

  test('success: the same city saved in other units can still be saved', () => {
    renderResults({ status: 'success', report: makeReport({ units: 'imperial' }) }, [
      makeSavedLocation(),
    ]);
    expect(screen.getByRole('button', { name: 'Save' })).toBeEnabled();
  });
});
