import { useEffect, useEffectEvent } from 'react';
import type { ResponseWeather, SavedLocation } from '../types/types.ts';
import { findWeather } from '../api/api.ts';
import { getErrorMessage } from '../shared/functions.ts';

type LocationWeatherHandler = {
  onSuccess: (id: string, weather: ResponseWeather) => void;
  onError: (id: string, error: string) => void;
};

export default function useLocationWeather(
  location: SavedLocation,
  { onSuccess, onError }: LocationWeatherHandler,
) {
  const { id } = location;
  const isLoading = location.status === 'loading';

  const handleSuccess = useEffectEvent(onSuccess);
  const handleError = useEffectEvent(onError);

  useEffect(() => {
    if (!isLoading) return;

    const controller = new AbortController();

    findWeather(location.location, location.units, controller.signal).then(
      (weather) => {
        if (controller.signal.aborted) return;
        handleSuccess(id, { ...weather, fetchedAt: Date.now() });
      },
      (error: unknown) => {
        if (controller.signal.aborted) return;
        handleError(id, getErrorMessage(error));
      },
    );

    return () => controller.abort();
  }, [id, location, isLoading]);
}
