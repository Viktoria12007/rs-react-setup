import type { ReportWeather } from '../../types/types.ts';
import { describeWeather } from '../../shared/functions.ts';

interface IWeatherCardProps {
  report: ReportWeather;
  isSaved: boolean;
  onSave: (report: ReportWeather) => void;
}

// oxlint-disable-next-line max-lines-per-function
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

      <ul className="grid gap-4 sm:grid-cols-3">
        <li>
          <div className="text-sm text-slate-300">Feels like</div>
          <div className="font-medium">
            {weather.current.apparent_temperature}
            {weather.current_units.temperature_2m}
          </div>
        </li>
        <li>
          <div className="text-sm text-slate-300">Humidity</div>
          <div className="font-medium">
            {weather.current.relative_humidity_2m}
            {weather.current_units.relative_humidity_2m}
          </div>
        </li>
        <li>
          <div className="text-sm text-slate-300">Wind</div>
          <div className="font-medium">
            {weather.current.wind_speed_10m}
            {weather.current_units.wind_speed_10m}
          </div>
        </li>
        <li>
          <div className="text-sm text-slate-300">Precipitation</div>
          <div className="font-medium">
            {weather.current.precipitation}
            {weather.current_units.precipitation}
          </div>
        </li>
      </ul>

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
