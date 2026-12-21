import { describe, expect, it, vi } from 'vitest';
import { makeCharacter, makeList, mockApi, reply } from '../test/fixtures.ts';
import {
  API_URL,
  charactersLoader,
  charactersURL,
  characterURL,
  detailLoader,
  HttpError,
} from './api.ts';

const request = (path: string) => new Request(`http://localhost${path}`);

describe('URLs', () => {
  it('builds the list and the character URL', () => {
    expect(charactersURL(2)).toBe(`${API_URL}/character/?page=2`);
    expect(charactersURL(1, 'rick & morty')).toBe(
      `${API_URL}/character/?page=1&name=rick+%26+morty`,
    );
    expect(characterURL(5)).toBe(`${API_URL}/character/5`);
  });
});

describe('charactersLoader', () => {
  it('requests the page and the search from the URL and passes the signal', async () => {
    const body = makeList([makeCharacter(1)]);
    const { fetchMock } = mockApi(() => reply(body));
    const req = request('/?page=2&search=rick');

    await expect(charactersLoader(req)).resolves.toEqual({ data: body, error: null });
    expect(fetchMock).toHaveBeenCalledOnce();
    expect(fetchMock.mock.calls[0][0]).toBe(charactersURL(2, 'rick'));
    expect(fetchMock.mock.calls[0][1]?.signal).toBe(req.signal);
  });

  it('redirects from an invalid page without a request', async () => {
    const { fetchMock } = mockApi();
    const result = await charactersLoader(request('/characters/2?page=02&search=rick'));

    expect(result).toBeInstanceOf(Response);
    expect((result as Response).headers.get('Location')).toBe('/characters/2?page=2&search=rick');
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe.each([
  ['charactersLoader', () => charactersLoader(request('/'))],
  ['detailLoader', () => detailLoader(request('/characters/1'), { characterId: '1' })],
])('%s errors', (_name, load) => {
  it('returns a 404 as an empty result', async () => {
    mockApi(() => reply({}, 404));
    const result = await load();

    expect(result).toEqual({ data: null, error: expect.any(HttpError) });
    expect(result).toHaveProperty('error.status', 404);
  });

  it('throws any other failure', async () => {
    mockApi(() => reply({}, 500));
    await expect(load()).rejects.toMatchObject({ name: 'HttpError', status: 500 });

    const networkError = new TypeError('Failed to fetch');
    vi.stubGlobal('fetch', () => Promise.reject(networkError));
    await expect(load()).rejects.toBe(networkError);
  });
});
