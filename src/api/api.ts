import type { Character, ResponseCharacter } from '../types/types.ts';
import { parsePage } from '../shared/functions.ts';
import { type Params, redirect } from 'react-router';

export const API_URL = 'https://rickandmortyapi.com/api';

export class HttpError extends Error {
  readonly status: number;

  constructor(status: number) {
    super(`The server responded with status ${status}. Please try again later.`);
    this.name = 'HttpError';
    this.status = status;
  }
}

async function fetchJSON<T>(url: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new HttpError(response.status);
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

export async function charactersLoader(request: Request) {
  try {
    const url = new URL(request.url);
    const rawPage = url.searchParams.get('page');
    const page = parsePage(rawPage);

    if (rawPage !== null && rawPage !== String(page)) {
      url.searchParams.set('page', String(page));
      return redirect(`${url.pathname}${url.search}`);
    }

    const search = url.searchParams.get('search') ?? '';
    return {
      data: await getCharacters(charactersURL(page, search), request.signal),
      error: null,
    };
  } catch (error) {
    if (error instanceof HttpError && error.status === 404) {
      return {
        data: null,
        error,
      };
    }

    throw error;
  }
}

export function getDetail(url: string, signal: AbortSignal) {
  return fetchJSON<Character>(url, signal);
}

export async function detailLoader(request: Request, params: Params) {
  try {
    return {
      data: await getDetail(characterURL(Number(params.characterId)), request.signal),
      error: null,
    };
  } catch (error) {
    if (error instanceof HttpError && error.status === 404) {
      return {
        data: null,
        error,
      };
    }

    throw error;
  }
}
