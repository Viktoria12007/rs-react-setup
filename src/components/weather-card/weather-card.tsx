import type { Status, Weather } from '../../types/types.ts';
import Loader from '../loader/loader.tsx';
import Empty from '../empty/empty.tsx';

interface IWeatherProps {
  weather: Weather | null;
  status: Status;
}

export default function WeatherCard({ weather, status }: IWeatherProps) {
  switch (status) {
    case 'loading':
      return <Loader />;
    case 'success':
      return (
        weather && (
          <div className="inline-flex flex-col h-full shadow justify-between rounded-lg pb-8 p-6 xl:p-8 mt-3 bg-gray-50">
            <div>
              Temperature:{' '}
              <span>
                {weather.current.temperature_2m} {weather.current_units.temperature_2m}
              </span>
            </div>
            <div>
              Relative humidity:{' '}
              <span>
                {weather.current.relative_humidity_2m} {weather.current_units.relative_humidity_2m}
              </span>
            </div>
            <div>
              Wind:{' '}
              <span>
                {weather.current.wind_speed_10m} {weather.current_units.wind_speed_10m}
              </span>
            </div>
            <button>Add</button>
          </div>
        )
      );
    case 'empty':
      return <Empty message={'Data not found. Select another city.'} />;
    case 'error':
      return (
        <div>
          <span>Could not load weather. Please check your connection and try again.</span>
        </div>
      );
  }
}
