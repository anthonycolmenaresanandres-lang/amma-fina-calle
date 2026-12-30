// Check the actual static pages after Next builds. No credentials or network.
import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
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
// Guard the approved art and motion alongside the buyer-facing terms.
// Read the rendered image tags, never hidden scripts or preload declarations.
const cafe = "/assets/colattao/colattao-menu-hero-4x5-v1.webp";
const crest = "/assets/fina-calle-os-logo.png";
const ironvale = "/assets/showcase/ironvale.webp";
const bodega = "/assets/bodega/fall/cafe-interior.webp";
function checkArtwork(path, files) {
  const rendered = pages.get(path).replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
  const images = rendered.match(/<img\b[^>]+>/g) ?? [];
  for (const asset of files) {
    assert.ok(statSync(join("public", asset)).size > 0, "Missing file " + asset);
    assert.ok(images.some((img) => img.includes(encodeURIComponent(asset)) || img.includes(asset)),
      "Missing rendered art on " + path + " " + asset);
  }
  return rendered;
}
const home = checkArtwork("/", [crest, cafe, bodega, ironvale]);
assert.match(home, /<canvas[^>]*data-dust-canvas/);
const source = home.match(/<img[^>]*data-dust-source="crest"[^>]*>/)?.[0];
assert.ok(source?.includes('data-dust-next="02"') && source.includes('data-dust-next-image="proof"'),
  "The crest must have a matching animation destination");
assert.match(home, /<section[^>]*id="demos"[^>]*data-page="02"/);
assert.match(home, /<img[^>]*data-dust-target="proof"/);
for (const path of [en, es]) {
  const content = checkArtwork(path, [cafe]);
  assert.ok(content.includes('href="https://colattao-cafe-rush.vercel.app/menu"'));
  assert.ok(content.includes('href="https://colattao-dash.thony.chatgpt.site/"'));
  const heading = content.match(/<h1[^>]*>(.*?)<\/h1>/s)?.[1]?.replace(/<[^>]*>/g, "");
  assert.equal(heading, path === en ? "Your menu, one scan away." : "Tu menú, a un solo escaneo.");
}

const kingdom = "/es/reino-de-los-cristales";
assert.ok(pages.has(kingdom), "Missing Spanish game in public sitemap");
const gameTitle = "El Reino de los Cristales";
const game = schema(kingdom, "VideoGame");
assert.equal(game.name, gameTitle);
assert.equal(game.inLanguage, "es");
assert.equal(game.publisher["@id"], company["@id"]);
assert.equal(game.potentialAction.target, "https://reino-de-los-cristales.thony.chatgpt.site/");
const landing = checkArtwork(kingdom, ["/assets/cristales/kingdom.webp", "/assets/cristales/lua.svg", "/assets/cristales/mapa.jpg"]);
assert.match(landing, /<main lang="es"/);
const mobile = "/assets/cristales/kingdom-mobile.webp";
assert.ok(landing.toLowerCase().includes(`srcset="${mobile}"`) && statSync(join("public", mobile)).size > 0);
assert.ok(landing.includes(`href="${game.potentialAction.target}"`));
assert.ok(home.includes(`href="${kingdom}"`) && plain("/").includes(gameTitle));
assert.ok(readFileSync("public/llms.txt", "utf8").includes(game.url));
for (const fact of [game.name, "216 misiones", "tercero de primaria", "235 gemas", "Jugar ahora"]) {
  assert.ok(plain(kingdom).includes(fact), "Missing game information: " + fact);
}

console.log("Launch checks passed for", urls.length, "public URLs, original art, motion hooks, sitemaps and both restaurant languages.");
