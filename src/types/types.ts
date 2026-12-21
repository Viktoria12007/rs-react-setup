import type { HttpError } from '../api/api.ts';

export interface ResponseCharacterLoader<T> {
  data: T | null;
  error: HttpError | null;
}

export interface ResponseCharacter<T> {
  info: {
    count: number;
    next: string;
    pages: number;
    prev: string;
  };
  results: T[];
}

export interface Character {
  id: number;
  name: string;
  species: string;
  gender: string;
  status: CharacterStatus;
  image: string;
  type: string;
  url: string;
  episode: string[];
  location: {
    name: string;
    url: string;
  };
  origin: {
    name: string;
    url: string;
  };
  createdAt: string;
}

export type CharacterStatus = 'Alive' | 'Dead' | 'unknown';
