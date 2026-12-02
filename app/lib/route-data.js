// Loaders for pages that show match, table or squad data. A route uses them as:
//
//   const load = async ({ params }) => data.getMatches("vets");
//   export const loader = (args) => runLoader(load, args);
//   export const clientLoader = (args) => runClientLoader(load, args);
//   clientLoader.hydrate = true;
//
// - At build time `loader` runs once per page, so the static HTML already
//   contains the data (search engines and slow phones see it immediately).
// - In the browser `clientLoader` runs on hydration and on every navigation,
//   so visitors get current data from the data source without a rebuild.
//   If that request fails, the page keeps the build-time data.
// Both return { data, error } and never throw, so a league site or API
// outage shows a notice instead of breaking the page.

export async function runLoader(load, args) {
  try {
    return { data: await load(args), error: null };
  } catch (err) {
    console.error("[data]", err);
    return { data: null, error: String(err?.message ?? err) };
  }
}

export async function runClientLoader(load, args) {
  const fresh = await runLoader(load, args);
  if (fresh.data) return fresh;
  try {
    const built = await args.serverLoader();
    if (built?.data) return { ...built, error: fresh.error };
  } catch {
    // No build-time data for this path (e.g. a player added after the last build).
  }
  return fresh;
}
