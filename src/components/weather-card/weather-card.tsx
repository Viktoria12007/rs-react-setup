import type { ReportWeather } from '../../types/types.ts';
import { describeWeather } from '../../shared/functions.ts';

interface IWeatherCardProps {
  report: ReportWeather;
}

// oxlint-disable-next-line max-lines-per-function
export default function WeatherCard({ report }: IWeatherCardProps) {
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

      <dl className="grid gap-4 sm:grid-cols-3">
        <div>
          <dt className="text-sm text-slate-300">Feels like</dt>
          <dd className="font-medium">
            {weather.current.apparent_temperature}
            {weather.current_units.temperature_2m}
          </dd>
        </div>
        <div>
          <dt className="text-sm text-slate-300">Humidity</dt>
          <dd className="font-medium">
            {weather.current.relative_humidity_2m}
            {weather.current_units.relative_humidity_2m}
          </dd>
        </div>
        <div>
          <dt className="text-sm text-slate-300">Wind</dt>
          <dd className="font-medium">
            {weather.current.wind_speed_10m}
            {weather.current_units.wind_speed_10m}
          </dd>
        </div>
        <div>
          <dt className="text-sm text-slate-300">Precipitation</dt>
          <dd className="font-medium">
            {weather.current.precipitation}
            {weather.current_units.precipitation}
          </dd>
        </div>
      </dl>
    </article>
  );
}
