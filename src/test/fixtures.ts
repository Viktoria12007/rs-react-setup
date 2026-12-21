import { vi } from 'vitest';
import type { Character, ResponseCharacter } from '../types/types.ts';

export const TOTAL_PAGES = 3;

export function makeCharacter(id: number, overrides: Partial<Character> = {}): Character {
  return {
    id,
    name: `Character ${id}`,
    species: 'Human',
    gender: 'Male',
    status: 'Alive',
    image: `https://rickandmortyapi.com/api/character/avatar/${id}.jpeg`,
    type: '',
    url: `https://rickandmortyapi.com/api/character/${id}`,
    episode: ['episode/1', 'episode/2'],
    location: { name: 'Citadel of Ricks', url: '' },
    origin: { name: 'Earth (C-137)', url: '' },
    createdAt: '2017-11-04T18:48:46.250Z',
    ...overrides,
  };
}

export function makeList(results: Character[], pages = TOTAL_PAGES): ResponseCharacter<Character> {
  return { info: { count: results.length * pages, pages, next: '', prev: '' }, results };
}

export function reply(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status });
}

export function pendingReply() {
  let send!: (response: Response) => void;
  const promise = new Promise<Response>((resolve) => {
    send = resolve;
  });
  return { promise, send };
}

function defaultReply(url: URL) {
  const id = /\/character\/(\d+)$/u.exec(url.pathname)?.[1];
  if (id) {
    return reply(makeCharacter(Number(id)));
  }

  const name = url.searchParams.get('name');
  if (name) {
    return reply(makeList([makeCharacter(1, { name: `${name} Sanchez` })], 1));
  }

  const page = Number(url.searchParams.get('page'));
  return reply(makeList([makeCharacter(page * 10 + 1), makeCharacter(page * 10 + 2)]));
}

type Handler = (url: URL) => Response | Promise<Response> | undefined;

export function mockApi(handler?: Handler) {
  const fetchMock = vi.fn<(url: string, init?: RequestInit) => Promise<Response>>((url) => {
    const parsed = new URL(url);
    return Promise.resolve(handler?.(parsed) ?? defaultReply(parsed));
  });
  vi.stubGlobal('fetch', fetchMock);

  return { fetchMock, requests: () => fetchMock.mock.calls.map(([url]) => url) };
}
