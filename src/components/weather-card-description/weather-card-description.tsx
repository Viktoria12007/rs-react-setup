import type { ResponseWeather } from '../../types/types.ts';

interface IWeatherCardDescriptionProps {
  weather: ResponseWeather;
}

export default function WeatherCardDescription({ weather }: IWeatherCardDescriptionProps) {
  return (
    <ul className="grid gap-4 sm:grid-cols-4">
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
  );
}
