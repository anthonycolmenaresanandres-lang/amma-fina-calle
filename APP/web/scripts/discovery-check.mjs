// Check the actual static pages after Next builds. No credentials or network.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const origin = "https://finacalleos.com";
const read = (name) => readFileSync(join(".next/server/app", name), "utf8");
const robots = read("robots.txt.body");
const groups = robots.split(/\r?\n\s*\r?\n/);
for (const [agent, rule] of [["OAI-SearchBot", "Allow"], ["GPTBot", "Disallow"]]) {
  const group = groups.find((g) => g.split(/\r?\n/).includes("User-Agent: " + agent));
  assert.ok(group?.split(/\r?\n/).includes(rule + ": /"), "Check crawler rules for " + agent);
}
for (const path of ["/sitemap.xml", "/news/sitemap.xml"]) {
  assert.ok(robots.includes("Sitemap: " + origin + path), "Missing sitemap " + path);
}

const urls = Array.from(read("sitemap.xml.body").matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1]);
assert.equal(urls.length, new Set(urls).size, "Duplicate public URL");
const pages = new Map();
for (const url of urls) {
  const { pathname } = new URL(url);
  assert.equal(url, origin + pathname, "Only canonical, query-free public URLs belong here");
  assert.doesNotMatch(pathname, /^\/(?:api|owner|auth|pilot|customers|admin|account|internal)(?:\/|$)/);
  const html = read((pathname === "/" ? "index" : pathname.slice(1)) + ".html");
  const head = html.split("</head>")[0];
  const canonical = head.match(/rel="canonical" href="([^"]+)"/)?.[1];
  assert.equal(canonical && new URL(canonical).href, url, "Incorrect canonical on " + pathname);
  const share = head.match(/property="og:url" content="([^"]+)"/)?.[1];
  assert.equal(share && new URL(share).href, url, "Incorrect share URL on " + pathname);
  assert.match(head, /<title>[^<]+<\/title>/);
  assert.match(head, /name="description" content="[^"]+"/);
  assert.doesNotMatch(head, /<meta[^>]*name="robots"[^>]*noindex/i);
  pages.set(pathname, html);
}
for (const path of ["/", "/for-restaurants", "/es/para-restaurantes", "/case-studies/colattao", "/request-update"]) {
  assert.ok(pages.has(path), "Missing public URL " + path);
}

function schema(path, type) {
  const rows = Array.from(pages.get(path).matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g),
    (m) => JSON.parse(m[1]));
  const value = rows.find((row) => row["@type"] === type);
  assert.ok(value, "Missing " + type + " markup on " + path);
  assert.equal(value.url, origin + path);
  return value;
}

const company = schema("/", "Organization");
const plan = schema("/for-restaurants", "Service");
assert.equal(plan.provider["@id"], company["@id"]);
assert.equal(plan.offers.url, plan.url + "#start");
const price = plan.offers.priceSpecification;
assert.equal(price.priceCurrency, "USD");
assert.equal(price.unitText, "month per location");
assert.ok(Number.isFinite(price.minPrice) && price.minPrice > 0);
const amount = "$" + price.minPrice + "/month per location";
const plain = (path) => pages.get(path).replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "").replace(/<[^>]*>/g, "");
assert.ok(plan.description.includes(amount));
for (const path of ["/", "/for-restaurants"]) {
  assert.ok(plain(path).includes("Starting at " + amount), "Visible price disagrees on " + path);
}
const en = "/for-restaurants";
const es = "/es/para-restaurantes";
const study = "/case-studies/colattao";
assert.equal(company.makesOffer.itemOffered["@id"], plan["@id"]);
assert.match(pages.get("/"), /href="\/for-restaurants"[^>]*>Restaurant QR menus and pricing/);
assert.match(pages.get(study), /href="\/for-restaurants"/);
for (const [path, other] of [[en, es], [es, en]]) {
  const service = schema(path, "Service");
  assert.equal(service["@id"], plan["@id"]);
  assert.equal(service.offers.url, origin + path + "#start");
  assert.equal(service.offers.priceSpecification.minPrice, price.minPrice);
  assert.equal(service.offers.priceSpecification.priceCurrency, "USD");
  assert.equal(service.subjectOf.url, origin + study);
  const html = pages.get(path);
  const head = html.split("</head>")[0];
  for (const [language, target] of [["en-US", en], ["es-US", es], ["x-default", en]]) {
    assert.ok(head.toLowerCase().includes(`hreflang="${language}" href="${origin}${target}"`.toLowerCase()),
      "Missing language alternate " + language + " on " + path);
  }
  assert.ok(html.includes(`href="${other}"`));
  assert.ok(html.includes(`href="${origin}${study}"`));
  assert.match(html, /id="start"/);
  assert.match(html, /href="#start"/);
  assert.match(plain(path), /Virginia Beach/);
}
assert.match(plain(en), /POS integration are excluded/);
const spanishPrice = "US$" + price.minPrice + " al mes por local";
assert.ok(plain(es).includes("Desde " + spanishPrice));
assert.ok(schema(es, "Service").description.includes(spanishPrice));
assert.match(plain(es), /no incluye pedidos, pagos/);
assert.match(pages.get(es), /<main lang="es"/);
assert.match(plain(es), /Solicitar una propuesta por escrito/);
console.log("Discovery checks passed for", urls.length, "public URLs, both sitemaps and both restaurant languages.");
