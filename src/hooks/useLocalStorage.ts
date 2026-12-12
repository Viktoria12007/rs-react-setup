export default function useLocalStorage<T>(key: string, initialState: T) {
  let state;

  try {
    const localStorageValue = localStorage.getItem(key);
    if (localStorageValue) {
      state = JSON.parse(localStorageValue);
    } else {
      state = initialState;
    }
  } catch {
    state = initialState;
  }

  function setState(value: T) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }

  return [state, setState] as const;
}
