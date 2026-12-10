import {
  type SubmitEvent,
  type ChangeEvent,
  useState,
  useCallback,
  useRef,
  type Dispatch,
  type SetStateAction,
} from 'react';
import { getApi } from '../../shared/api.ts';
import type { Location, ResponseLocation, Status, Units, Weather } from '../../types/types.ts';
import units from '../../shared/units.ts';

interface ISearchBarProps {
  status: Status;
  onWeatherChange: Dispatch<SetStateAction<Weather | null>>;
  onStatusChange: Dispatch<SetStateAction<Status>>;
}

// eslint-disable-next-line max-lines-per-function
export default function SearchBar({ status, onWeatherChange, onStatusChange }: ISearchBarProps) {
  const [city, setCity] = useState<string>('');
  const [selectedUnits, setSelectedUnits] = useState<Units>('metric');
  const [_location, setLocation] = useState<Location | null>(null);

  const controllerReference = useRef<AbortController | null>(null);

  function handleInput(e: ChangeEvent<HTMLInputElement>) {
    setCity(e.target.value.trim());
  }

  function handleSelect(e: ChangeEvent<HTMLSelectElement>) {
    setSelectedUnits(e.target.value as Units);
  }

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    fetchLocations();
  }

  const fetchWeather = useCallback(
    (selectedLocation: Location) => {
      controllerReference.current?.abort();

      const controller = new AbortController();
      controllerReference.current = controller;

      onStatusChange('loading');

      void getApi<Weather>(
        `https://api.open-meteo.com/v1/forecast?latitude=${selectedLocation?.latitude}&longitude=${selectedLocation?.longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,precipitation&temperature_unit=${units[selectedUnits].temperature_unit}&wind_speed_unit=${units[selectedUnits].wind_speed_unit}&precipitation_unit=${units[selectedUnits].precipitation_unit}&timezone=auto`,
        controller.signal,
      )
        .then((response) => {
          if (controller.signal.aborted) return;

          onWeatherChange(response);
          onStatusChange(response ? 'success' : 'empty');
        })
        .catch(() => {
          if (controller.signal.aborted) return;

          onStatusChange('error');
        })
        .finally(() => {
          if (controllerReference.current === controller) {
            controllerReference.current = null;
          }
        });
    },
    [selectedUnits, onWeatherChange, onStatusChange],
  );

  const fetchLocations = useCallback(() => {
    controllerReference.current?.abort();

    const controller = new AbortController();
    controllerReference.current = controller;

    onStatusChange('loading');

    void getApi<ResponseLocation>(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}`,
      controller.signal,
    )
      .then((response) => {
        if (controller.signal.aborted) return;

        if (response.results) {
          setLocation(response.results[0]);
          onStatusChange(response.results.length === 0 ? 'empty' : 'success');
          fetchWeather(response.results[0]);
        } else {
          onStatusChange('empty');
        }
      })
      .catch(() => {
        if (controller.signal.aborted) return;
        onStatusChange('error');
      })
      .finally(() => {
        if (controllerReference.current === controller) {
          controllerReference.current = null;
        }
      });
  }, [city, fetchWeather, onStatusChange]);

  // const retry = () => {
  //     setStatus('loading');
  //     fetchGames();
  // };

  return (
    <form className="flex justify-center md:flex-row gap-3" onSubmit={(e) => handleSubmit(e)}>
      <div className="flex">
        <input
          name="city"
          type="text"
          placeholder="Enter a city"
          className="w-full md:w-80 px-3 h-10 rounded-l border-2 border-sky-500 focus:outline-none focus:border-sky-500"
          value={city}
          onChange={(e) => handleInput(e)}
        />
        <button
          type="submit"
          className="hover:cursor-pointer disabled:cursor-not-allowed text-center inline-flex items-center bg-sky-500 text-white rounded-r px-2 md:px-3 py-0 md:py-1"
          disabled={status === 'loading'}
        >
          {status === 'loading' ? (
            <>
              <svg
                aria-hidden="true"
                className="inline w-4 h-4 me-3 text-white animate-spin"
                viewBox="0 0 100 101"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                  fill="#E5E7EB"
                />
                <path
                  d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                  fill="currentColor"
                />
              </svg>
              <span>Loading...</span>
            </>
          ) : (
            <span>Search</span>
          )}
        </button>
      </div>
      <select
        name="pricingType"
        className="cursor-pointer h-10 border-2 border-sky-500 focus:outline-none focus:border-sky-500 text-sky-500 rounded px-2 md:px-3 py-0 md:py-1 tracking-wider"
        value={selectedUnits}
        onChange={(e) => handleSelect(e)}
      >
        <option value="metric" className="cursor-pointer">
          Metric
        </option>
        <option value="imperial" className="cursor-pointer">
          Imperial
        </option>
      </select>
    </form>
  );
}
