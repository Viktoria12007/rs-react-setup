export const API_URL = 'https://rickandmortyapi.com/api';

export async function getCharacters<T>(url: string, params: Record<string, string>): Promise<T> {
  const response = await fetch(`${url}/character?${new URLSearchParams(params)}`);
  const data = await response.json();
  return data;
}
