// Run against a production build: node scripts/check-seo.mjs http://localhost:3000
import assert from "node:assert/strict";

const base = new URL(process.argv[2] ?? "http://localhost:3000");
const preferred = "https://www.hbgroofing.com";

async function get(path) {
  const response = await fetch(new URL(path, base), { redirect: "manual" });
  assert.equal(response.status, 200, path);
  return response.text();
}

const robots = await get("/robots.txt");
assert.match(robots, /^Allow: \/$/m);
assert.doesNotMatch(robots, /^Disallow:\s*\//im);
assert.ok(robots.includes(`Sitemap: ${preferred}/sitemap.xml`));

const sitemap = await get("/sitemap.xml");
const urls = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), ([, url]) => new URL(url));
const paths = new Set(urls.map(url => url.pathname));
assert.equal(paths.size, 28);
assert.equal(paths.size, urls.length);
assert.ok(!paths.has("/estimate/thanks"));

async function page(path, indexable = true) {
  const html = await get(path);
  const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/)?.[1];
  assert.ok(head, `Missing head: ${path}`);
  assert.match(head, /<title>[^<]+<\/title>/, path);
  assert.match(head, /<meta name="description" content="[^"]+"/, path);
  assert.match(head, /<meta name="business-profile-verification"/, path);
  assert.equal(html.match(/<link rel="canonical"/g)?.length, 1, path);
  const canonical = head.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  assert.ok(canonical, `Missing canonical in head: ${path}`);
  assert.equal(new URL(canonical).href, new URL(new URL(path, base).pathname, preferred).href, path);
  const directives = head.match(/<meta name="robots" content="([^"]+)"/)?.[1];
  assert.equal(directives, indexable ? "index, follow" : "noindex, nofollow", path);
  return html;
}

for (const url of urls) {
  assert.equal(url.origin, preferred);
  await page(url.pathname);
}
await page("/estimate/thanks?ref=abcd1234", false);
await page("/estimate?service=metal-roofing");
console.log(`Passed: ${urls.length} sitemap pages, robots.txt, confirmation and parameterized estimate.`);
