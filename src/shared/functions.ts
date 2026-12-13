import { DESCRIPTIONS } from './constants.ts';
import type { Location, ReportWeather } from '../types/types.ts';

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

export function isLocation(value: object): value is Location {
  return 'latitude' in value && 'longitude' in value;
}
