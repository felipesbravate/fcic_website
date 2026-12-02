// Data-source settings, read from VITE_* environment variables (see .env.example).

export const SOURCES = ["mock", "api"];

/**
 * @param {Record<string, string | undefined>} env  import.meta.env in the app, loadEnv() at build time
 */
export function readConfig(env = {}) {
  const source = (env.VITE_DATA_SOURCE || "mock").trim().toLowerCase();
  if (!SOURCES.includes(source)) {
    throw new Error(`VITE_DATA_SOURCE must be one of ${SOURCES.join(", ")}, got "${source}"`);
  }
  const apiBaseUrl = (env.VITE_API_BASE_URL || "").trim().replace(/\/+$/, "");
  if (source === "api" && !apiBaseUrl) {
    throw new Error("VITE_DATA_SOURCE=api needs VITE_API_BASE_URL");
  }
  return {
    source,
    apiBaseUrl,
    apiTimeoutMs: Number(env.VITE_API_TIMEOUT_MS) || 8000,
    siteUrl: (env.VITE_SITE_URL || "https://fcic.cat").trim().replace(/\/+$/, ""),
  };
}
