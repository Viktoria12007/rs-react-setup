import { DESCRIPTIONS } from './constants.ts';
import type { ReportWeather } from '../types/types.ts';

export function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export function describeWeather(code: number): string {
  return DESCRIPTIONS[code] ?? 'Unknown conditions';
}

export function getSavedLocationId({ location, units }: ReportWeather): string {
  return `${location.id},${units}`;
}

export function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Something went wrong. Please try again.';
}
