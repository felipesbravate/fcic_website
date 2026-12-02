// A stand-in for the club API: serves the local snapshot through the same
// endpoints and shapes the real server must provide (docs/data-api.md).
// Use it to try the site in API mode, or as a reference when building the
// real API:   npm run mock-api   then   VITE_DATA_SOURCE=api VITE_API_BASE_URL=http://localhost:8787 npm run dev
import { createServer } from "node:http";
import { createMockSource } from "../app/data/sources/mock.js";

const PORT = Number(process.env.PORT) || 8787;
const source = createMockSource();

const routes = [
  [/^\/teams\/(first|vets)\/matches$/, (m) => source.matches(m[1]).then(({ asOf, ...rest }) => rest)],
  [/^\/teams\/(first|vets)\/standings$/, (m) => source.standings(m[1])],
  [/^\/teams\/(first|vets)\/squad$/, (m) => source.squad(m[1])],
  [/^\/players\/([\w-]+)$/, (m) => source.player(m[1])],
];

createServer(async (req, res) => {
  const path = new URL(req.url, "http://localhost").pathname.replace(/\/+$/, "");
  const headers = { "Content-Type": "application/json; charset=utf-8", "Access-Control-Allow-Origin": "*" };
  for (const [re, handler] of routes) {
    const m = path.match(re);
    if (!m) continue;
    const body = await handler(m);
    res.writeHead(body ? 200 : 404, headers);
    return res.end(JSON.stringify(body ?? { error: "not found" }));
  }
  res.writeHead(404, headers);
  res.end(JSON.stringify({ error: "not found" }));
}).listen(PORT, () => console.log(`Mock club API on http://localhost:${PORT}`));
