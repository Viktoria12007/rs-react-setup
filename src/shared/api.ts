export async function getApi<T>(path: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(`${path}`, { signal });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  const body: unknown = await response.json();
  if (typeof body !== 'object' || body === null) {
    throw new Error('The server returned an unexpected response');
  }
  return body as T;
}
