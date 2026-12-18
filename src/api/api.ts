import type { Character, ResponseCharacter } from '../types/types.ts';
import { parsePage } from '../shared/functions.ts';

export const API_URL = 'https://rickandmortyapi.com/api';

export default async function fetchJSON<T>(url: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(`The server responded with status ${response.status}. Please try again later.`);
  }

  return await response.json();
}

export function charactersURL(page: number, search?: string) {
  const params = new URLSearchParams({ page: String(page) });

  if (search) {
    params.set('name', search);
  }

  return `${API_URL}/character/?${params.toString()}`;
}

export function characterURL(id: number) {
  return `${API_URL}/character/${encodeURIComponent(id)}`;
}

export function getCharacters(url: string, signal: AbortSignal) {
  return fetchJSON<ResponseCharacter<Character>>(url, signal);
}

export function charactersLoader(request: Request) {
  const url = new URL(request.url);
  const page = parsePage(url.searchParams.get('page'));
  const search = url.searchParams.get('search') ?? '';
  return getCharacters(charactersURL(page, search), request.signal);
}

export function getDetail(url: string, signal: AbortSignal) {
  return fetchJSON<Character>(url, signal);
}
