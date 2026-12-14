import { act, renderHook } from '@testing-library/react';
import { describe, expect, test, vi } from 'vitest';
import useLocalStorage from './useLocalStorage.ts';

const KEY = 'test-key';

describe('useLocalStorage', () => {
  test('starts with the initial value and stores it', () => {
    const { result } = renderHook(() => useLocalStorage(KEY, 1));
    expect(result.current[0]).toBe(1);
    expect(localStorage.getItem(KEY)).toBe('1');
  });

  test('reads a stored value', () => {
    localStorage.setItem(KEY, JSON.stringify({ count: 5 }));
    const { result } = renderHook(() => useLocalStorage(KEY, { count: 0 }));
    expect(result.current[0]).toEqual({ count: 5 });
  });

  test('saves every new value', () => {
    const { result } = renderHook(() => useLocalStorage(KEY, 0));
    act(() => result.current[1](7));
    expect(result.current[0]).toBe(7);
    expect(localStorage.getItem(KEY)).toBe('7');
  });

  test('falls back to the initial value for broken JSON', () => {
    localStorage.setItem(KEY, '{broken');
    const { result } = renderHook(() => useLocalStorage(KEY, 'default'));
    expect(result.current[0]).toBe('default');
  });

  test('keeps working when storage cannot be written', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Quota exceeded', 'QuotaExceededError');
    });
    const { result } = renderHook(() => useLocalStorage(KEY, 0));
    act(() => result.current[1](3));
    expect(result.current[0]).toBe(3);
  });
});
