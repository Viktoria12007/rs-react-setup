import { describe, expect, test } from 'vitest';
import { makeReport } from '../test/fixtures.ts';
import { describeWeather, getErrorMessage, getSavedLocationId, isObject } from './functions.ts';

describe('isObject', () => {
  test('accepts objects and arrays only', () => {
    expect(isObject({})).toBe(true);
    expect(isObject([])).toBe(true);
    expect(isObject(null)).toBe(false);
    expect(isObject('text')).toBe(false);
    expect(isObject(1)).toBe(false);
  });
});

describe('describeWeather', () => {
  test('describes known WMO codes', () => {
    expect(describeWeather(0)).toBe('Clear sky');
    expect(describeWeather(95)).toBe('Thunderstorm');
  });

  test('falls back for an unknown code', () => {
    expect(describeWeather(42)).toBe('Unknown conditions');
  });
});

describe('getSavedLocationId', () => {
  test('combines the location id and the units', () => {
    expect(getSavedLocationId(makeReport())).toBe('2988507,metric');
    expect(getSavedLocationId(makeReport({ units: 'imperial' }))).toBe('2988507,imperial');
  });
});

describe('getErrorMessage', () => {
  test('returns the message of an Error', () => {
    expect(getErrorMessage(new Error('City not found'))).toBe('City not found');
  });

  test('returns a general message for anything else', () => {
    expect(getErrorMessage('oops')).toBe('Something went wrong. Please try again.');
  });
});
