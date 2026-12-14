import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test, vi } from 'vitest';
import { forecastBody, makeReport, PARIS } from '../../test/fixtures.ts';
import type { ReportWeather } from '../../types/types.ts';
import WeatherCard from './weather-card.tsx';

const onSaveMock = () => vi.fn<(report: ReportWeather) => void>();

test('shows the place, the temperature and the conditions', () => {
  render(<WeatherCard report={makeReport()} isSaved={false} onSave={onSaveMock()} />);

  expect(screen.getByRole('heading', { name: 'Paris' })).toBeInTheDocument();
  expect(screen.getByText('Île-de-France, France')).toBeInTheDocument();
  expect(screen.getByText('18.4°C')).toBeInTheDocument();
  expect(screen.getByText('Partly cloudy')).toBeInTheDocument();
});

test('shows the details with their units', () => {
  render(<WeatherCard report={makeReport()} isSaved={false} onSave={onSaveMock()} />);

  const details = screen.getAllByRole('listitem').map((item) => item.textContent);
  expect(details).toEqual([
    'Feels like17.2°C',
    'Humidity65%',
    'Wind12.3km/h',
    'Precipitation0.2mm',
  ]);
});

test('uses the units the service returned', () => {
  const report = makeReport({
    units: 'imperial',
    weather: { ...forecastBody({ temperature_2m: 65 }, true), fetchedAt: 0 },
  });
  render(<WeatherCard report={report} isSaved={false} onSave={onSaveMock()} />);

  expect(screen.getByText('65°F')).toBeInTheDocument();
  expect(screen.getByText('12.3mp/h')).toBeInTheDocument();
  expect(screen.getByText('0.2inch')).toBeInTheDocument();
});

test('hides the region line when there is no region or country', () => {
  const report = makeReport({ location: { ...PARIS, admin1: '', country: '' } });
  const { container } = render(
    <WeatherCard report={report} isSaved={false} onSave={onSaveMock()} />,
  );
  expect(container.querySelector('h3 + p')).toBeNull();
});

test('Save passes the report', async () => {
  const onSave = onSaveMock();
  const report = makeReport();
  render(<WeatherCard report={report} isSaved={false} onSave={onSave} />);

  await userEvent.click(screen.getByRole('button', { name: 'Save' }));
  expect(onSave).toHaveBeenCalledExactlyOnceWith(report);
});

test('a saved report cannot be saved again', () => {
  render(<WeatherCard report={makeReport()} isSaved onSave={onSaveMock()} />);
  expect(screen.getByRole('button', { name: 'Saved' })).toBeDisabled();
});
