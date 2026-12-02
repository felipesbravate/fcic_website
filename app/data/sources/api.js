// Club API on Felipe's server. Not live yet: the endpoints and response
// shapes are the contract in docs/data-api.md. Each method returns exactly
// what the mock source returns, so pages can't tell the two apart.

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export function createApiSource({ apiBaseUrl, apiTimeoutMs }, fetchImpl = globalThis.fetch) {
  async function get(path, { allow404 = false } = {}) {
    const url = `${apiBaseUrl}${path}`;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), apiTimeoutMs);
    try {
      const res = await fetchImpl(url, { headers: { Accept: "application/json" }, signal: ctrl.signal });
      if (allow404 && res.status === 404) return null;
      if (!res.ok) throw new ApiError(`GET ${url} answered ${res.status}`, res.status);
      return await res.json();
    } catch (err) {
      if (err.name === "AbortError") throw new ApiError(`GET ${url} timed out after ${apiTimeoutMs} ms`);
      throw err;
    } finally {
      clearTimeout(timer);
    }
  }

  return {
    matches: (team) => get(`/teams/${team}/matches`),
    standings: (team) => get(`/teams/${team}/standings`),
    squad: (team) => get(`/teams/${team}/squad`),
    player: (slug) => get(`/players/${encodeURIComponent(slug)}`, { allow404: true }),
  };
}
