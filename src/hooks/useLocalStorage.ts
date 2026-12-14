import { useEffect, useState } from 'react';

function readValue<T>(key: string, initialState: T): T {
  try {
    const localStorageValue = localStorage.getItem(key);
    if (localStorageValue) {
      return JSON.parse(localStorageValue);
    }
    return initialState;
  } catch {
    return initialState;
  }
}

export default function useLocalStorage<T>(key: string, initialState: T) {
  const [value, setValue] = useState(() => readValue<T>(key, initialState));

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }, [key, value]);

  return [value, setValue] as const;
}
