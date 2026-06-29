// Tiny fetch helper for the REST API your app consumes.
//
// TODO (Milestone 3): point BASE_URL at a public REST API of your choice
// (PokéAPI, GitHub, TheMealDB, REST Countries, CoinGecko, ...).
const BASE_URL = 'https://api.example.com';

// TODO: replace this with the real shape of one item from your API.
export type Item = {
  id: string;
  title: string;
};

/**
 * Generic GET helper. Throws on non-2xx so screens can show an error state.
 * TODO: add a timeout / AbortController and (optionally) basic retry.
 */
export async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`);
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status} ${res.statusText}`);
  }
  return (await res.json()) as T;
}

/**
 * Fetch the list shown on ListScreen.
 * TODO: map the raw API response into Item[] (ids/titles your UI needs).
 */
export async function getItems(): Promise<Item[]> {
  // const data = await getJson<SomeApiShape>('/items');
  // return data.results.map((r) => ({ id: String(r.id), title: r.name }));
  throw new Error('TODO: implement getItems() against your chosen REST API');
}
