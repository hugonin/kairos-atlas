/**
 * Wix Headless hosting serves only files that exist: a deep link such as
 * /en/opportunities/<id> returns 404 unless a file exists at that path.
 * After `vite build`, this script copies dist/index.html to every route of the
 * single-page app so that each URL can be opened directly or reloaded.
 *
 * Opportunity IDs are read from the Wix CMS (public read access).
 * Re-run `npm run build` and release after adding opportunities in the CMS.
 */
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createClient, OAuthStrategy } from "@wix/sdk";
import { items } from "@wix/data";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const html = await readFile(join(dist, "index.html"), "utf8");

const LANGS = ["en", "fr"];
const PAGES = ["", "opportunities", "saved", "matcher", "about", "auth"];

async function opportunityIds() {
  try {
    const { appId } = JSON.parse(await readFile(join(root, "wix.config.json"), "utf8"));
    const wix = createClient({ modules: { items }, auth: OAuthStrategy({ clientId: appId }) });
    const res = await wix.items.query("Opportunities").limit(1000).find();
    return res.items.map((i) => i._id).filter(Boolean);
  } catch (e) {
    console.warn(`[spa-routes] Could not read opportunities from Wix (${e?.message ?? e}). Detail pages will not get their own file.`);
    return [];
  }
}

const ids = await opportunityIds();
const routes = new Set(["auth/callback"]);
for (const lang of LANGS) {
  for (const page of PAGES) routes.add(page ? `${lang}/${page}` : lang);
  for (const id of ids) routes.add(`${lang}/opportunities/${id}`);
}

async function write(path) {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, html);
}

for (const route of routes) {
  await write(join(dist, route, "index.html")); // /route/ and /route/index.html
  await write(join(dist, `${route}.html`)); // /route (hosts that map to route.html)
}
await write(join(dist, "404.html")); // unknown URLs, if the host serves a custom 404 page

console.log(`[spa-routes] ${routes.size} routes written (${ids.length} opportunities) + 404.html`);
