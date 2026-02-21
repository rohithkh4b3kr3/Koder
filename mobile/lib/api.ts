export const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_BASE_URL || 'http://localhost:4000';

type FetchOptions = RequestInit & { parse?: 'json' | 'text' };

export async function fetchFromApi(path: string, options: FetchOptions = {}) {
  const res = await fetch(`${API_BASE_URL}${path}`, options);
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status}`);
  }
  if (options.parse === 'text') {
    return res.text();
  }
  return res.json();
}
