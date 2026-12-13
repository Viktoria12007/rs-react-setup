import { useEffect, useState } from 'react';
import type { RequestState, SearchParameters } from '../types/types.ts';
import { fetchWeather } from '../api/api.ts';
import { getErrorMessage } from '../shared/functions.ts';

export default function useWeatherSearch(search: SearchParameters | null) {
  const [result, setResult] = useState<RequestState>({ status: 'idle' });

  useEffect(() => {
    if (!search) return;

    const controller = new AbortController();

    fetchWeather(search, controller.signal).then(
      (report) => {
        if (controller.signal.aborted) return;

        setResult({ status: 'success', report });
      },
      (error: unknown) => {
        if (controller.signal.aborted) return;
        setResult({ status: 'error', message: getErrorMessage(error) });
      },
    );

    return () => controller.abort();
  }, [search]);

  return [result, setResult] as const;
}
