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
assert.equal(paths.size, 32);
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

const incoming = new Set();
for (const url of urls) {
  assert.equal(url.origin, preferred);
  const html = await page(url.pathname);
  for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="(\/[^"]*)"/g)) {
    const destination = new URL(href, preferred).pathname;
    if (destination !== url.pathname) incoming.add(destination);
  }
  if (url.pathname === "/" || url.pathname === "/services") {
    assert.match(html, /href="\/estimate\?service=gutters#estimate-form">Gutters<\/a>/);
  }
  if (url.pathname === "/service-areas/pittsburgh-pa") {
    assert.match(html, /href="\/projects\/complete-metal-exterior-transformation"/);
    assert.match(html, /Pittsburgh, PA/);
    assert.doesNotMatch(html, /Sharon, PA/);
  }
  if (url.pathname === "/service-areas/mercer-county-pa") {
    assert.match(html, /href="\/projects\/black-board-and-batten-barn"/);
    assert.match(html, /Sharon, PA/);
    assert.doesNotMatch(html, /href="\/projects\/complete-metal-exterior-transformation"/);
  }
  if (
    url.pathname === "/service-areas/cranberry-township-pa" ||
    url.pathname === "/service-areas/butler-county-pa" ||
    url.pathname === "/service-areas/erie-county-pa"
  ) {
    assert.doesNotMatch(html, /href="\/projects\/(complete-metal-exterior-transformation|black-board-and-batten-barn)"/);
  }
  if (url.pathname === "/projects/complete-metal-exterior-transformation") {
    assert.match(html, /href="\/service-areas\/pittsburgh-pa">Pittsburgh, PA<\/a>/);
    assert.match(html, /"contentLocation":\{"@type":"Place","name":"Pittsburgh, PA"\}/);
  }
  if (url.pathname === "/projects/black-board-and-batten-barn") {
    assert.match(html, /href="\/service-areas\/mercer-county-pa">Sharon, PA<\/a>/);
    assert.match(html, /"contentLocation":\{"@type":"Place","name":"Sharon, PA"\}/);
  }
  if (url.pathname === "/shingle-roofing") {
    assert.match(html, /<title>Shingle Roofing &amp; Roof Replacement in Pittsburgh, PA \| HBG<\/title>/);
    assert.match(html, /<h1>Pittsburgh Shingle Roofing Contractors<\/h1>/);
    assert.match(html, /"serviceType":"Shingle roof replacement"/);
    assert.match(html, /href="tel:\+17247197237"/);
  }
  if (url.pathname === "/roof-replacement") {
    assert.match(html, /<title>Roof Replacement Pittsburgh, PA \| Free Estimates \| HBG<\/title>/);
    assert.match(html, /<h1>Roof Replacement in Pittsburgh, PA<\/h1>/);
    assert.match(html, /"serviceType":"Roof replacement"/);
    assert.match(html, /href="\/shingle-roofing"/);
    assert.match(html, /href="\/metal-roofing"/);
  }
  if (url.pathname === "/blog/metal-roof-vs-shingles-pittsburgh") {
    assert.match(html, /<title>Metal Roof vs\. Shingles Cost in Pittsburgh \| HBG Roofing<\/title>/);
    assert.match(html, /<h1>Metal Roofing vs\. Shingles: Which Is Better If They Cost the Same\?<\/h1>/);
    assert.match(html, /"@type":"Article"/);
    assert.match(html, /Why Choose Before You See Both Prices\?/);
    assert.match(html, /Don’t the Exposed Screws Eventually Leak\?/);
    assert.match(html, /Which roof will cost you less over 30 years\?/);
    assert.match(html, /Scott Nerthling, Owner, HBG Roofing &amp; Contracting/);
    assert.match(html, /Get My Free Estimate/);
    assert.doesNotMatch(html, /metal roofing Pittsburgh estimate/);
    assert.doesNotMatch(html, /do not offer metal roof repairs/i);
  }
  if (url.pathname === "/roof-repair") {
    assert.match(html, /<title>Roof Repair in Pittsburgh, PA \| HBG Roofing &amp; Contracting<\/title>/);
    assert.match(html, /"serviceType":"Asphalt shingle roof repair"/);
    const body = html.match(/<section class="plain-page[\s\S]*?<\/main>/)[0];
    assert.doesNotMatch(body, /metal/i);
    assert.equal(body.match(/href="\/estimate\?service=roof-repair#estimate-form"/g)?.length, 2);
  }
  if (url.pathname === "/services") {
    const schema = Array.from(html.matchAll(/<script type="application\/ld\+json">(.+?)<\/script>/gs),
      ([, data]) => JSON.parse(data)).find(data => data.hasOfferCatalog);
    const offers = schema.hasOfferCatalog.itemListElement;
    const services = Array.from(html.matchAll(/<li><a href="([^"]+)">([^<]+)<\/a><\/li>/g),
      ([, href, label]) => [label, new URL(href, preferred).href]);
    assert.equal(services.length, 15);
    assert.deepEqual(offers.map(offer => [offer.itemOffered.name, offer.url]), services);
    assert.deepEqual(
      schema.areaServed.filter(area => area.url).map(area => area.url).sort(),
      urls.filter(area => area.pathname.startsWith("/service-areas/")).map(area => area.href).sort(),
    );
  }
}
for (const path of paths) assert.ok(incoming.has(path), `No internal links to ${path}`);
await page("/estimate/thanks?ref=abcd1234", false);
await page("/estimate?service=metal-roofing");
const gutters = await page("/estimate?service=gutters");
assert.match(gutters, /<option [^>]*selected[^>]*>Gutters<\/option>/);
const repair = await page("/estimate?service=roof-repair");
assert.match(repair, /<option [^>]*selected[^>]*>Shingle roof repair<\/option>/);
const replacement = await page("/estimate?service=roof-replacement");
assert.match(replacement, /<option [^>]*selected[^>]*>Roof replacement<\/option>/);
const shingleEstimate = await page("/estimate?service=shingle-roofing");
assert.match(shingleEstimate, /<option [^>]*selected[^>]*>Shingle roofing<\/option>/);
console.log(`Passed: ${urls.length} sitemap pages, head tags, robots, internal links, service catalog and estimates.`);
