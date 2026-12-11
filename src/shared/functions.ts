import { DESCRIPTIONS } from './constants.ts';

export function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export function describeWeather(code: number): string {
  return DESCRIPTIONS[code] ?? 'Unknown conditions';
}
