import type { ReportWeather } from '../../types/types.ts';
import { describeWeather } from '../../shared/functions.ts';
import WeatherCardDescription from '../weather-card-description/weather-card-description.tsx';

interface IWeatherCardProps {
  report: ReportWeather;
  isSaved: boolean;
  onSave: (report: ReportWeather) => void;
}

export default function WeatherCard({ report, isSaved, onSave }: IWeatherCardProps) {
  const { location, weather } = report;
  const place = [location.admin1, location.country].filter(Boolean).join(', ');

  return (
    <article className="flex flex-col gap-4">
      <div>
        <h3 className="text-2xl font-bold">{location.name}</h3>
        {place !== '' && <p className="text-slate-300">{place}</p>}
      </div>

      <div>
        <p className="text-5xl font-bold">
          {weather.current.temperature_2m}
          {weather.current_units.temperature_2m}
        </p>
        <p className="mt-1 text-lg">{describeWeather(weather.current.weather_code)}</p>
      </div>

      <WeatherCardDescription weather={weather} />

      <button
        type="button"
        className="hover:cursor-pointer h-11 self-start rounded-lg bg-sky-700 px-5 font-medium hover:bg-sky-600 disabled:cursor-not-allowed disabled:opacity-50"
        disabled={isSaved}
        onClick={() => onSave(report)}
      >
        {isSaved ? 'Saved' : 'Save'}
      </button>
    </article>
  );
}
