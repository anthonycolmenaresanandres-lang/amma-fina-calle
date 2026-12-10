import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const root = "src/app/(internal)/demo/bodega";
const boulevardPath = "src/app/m/bodega-location-2";
const read = (file: string) => readFileSync(file, "utf8");
const holland = read(`${root}/bodega-menu-view.tsx`);
const nav = read(`${root}/bodega-menu-nav.tsx`);
const dash = read(`${root}/bodega-dash-link.tsx`);
const dashStyle = read(`${root}/bodega-dash-link.module.css`);
const boulevard = read(`${boulevardPath}/second-location-menu.tsx`);
const meta = read(`${boulevardPath}/page.tsx`);
assert.match(holland, /<VenueMenuLayout/);
assert.match(holland, /<BodegaSignalLogo/);
assert.match(holland, /<BodegaMenuItems menu=\{menu\}/);
assert.equal((holland.match(/<BodegaDashLink location="holland"/g) ?? []).length, 1);
assert.doesNotMatch(holland + nav, /BodegaVibraLink|fall-rush-title|bodega-sessions-review/);
assert.ok(existsSync(`${root}/bodega-vibra-link.tsx`));
assert.match(dash, /holland: "https:\/\/bodegacafe757\.com\/site\?location=holland"/);
assert.match(dash, /boulevard: "https:\/\/bodegacafe757\.com\/site\?location=boulevard"/);
assert.equal((dash.match(/<a /g) ?? []).length, 1);
assert.match(dash, /href=\{bodegaDashUrls\[location\]\}/);
assert.match(dash, />Play Bodega Dash</);
assert.match(dashStyle, /\.poster\s*\{[\s\S]*?position: fixed;/);
for (const edge of ["left", "right", "bottom"]) {
  assert.ok(dashStyle.includes(`safe-area-inset-${edge}`), `Missing ${edge} safe-area protection`);
}
assert.match(dashStyle, /scroll-padding-bottom/);
assert.match(dashStyle, /\.poster:focus-visible/);
assert.equal((boulevard.match(/<BodegaDashLink location="boulevard"/g) ?? []).length, 1);
assert.match(boulevard, /<VenueMenuLayout/);
assert.match(boulevard, /<VenueMenuSection id="signature-cafecito"/);
assert.match(boulevard, /<BodegaSignalLogo/);
// Check each location-specific section independently so new categories do not
// get counted as signatures and identically named drinks stay in their own lists.
const expectedSections = [
  ["signature-cafecito", "signatureItems", ["Bodega Cat", "Spanish Latte", "Coco Loco", "La Isla", "Canela Love"]],
  ["matcha", "matchaItems", ["Matcha Latte", "Coquito", "Banana Bread", "Guayaba y Queso", "Ube Coconut"]],
  ["winter-drinks", "winterItems", ["Santa’s Cookie", "White Xmas", "Coquito", "Polar Express", "Gingerbread Chai"]],
  ["bodega-bites", "bitesItems", ["Avocado Toast", "Chicken Caesar Wrap", "Bagel Selections", "Bread Selections"]],
  ["breakfast-sandwiches", "breakfastItems", ["Ham & Swiss", "Turkey & Cheddar", "Chicken & Colby", "Bacon, Egg & Cheese", "Sausage, Egg & Cheese"]],
  ["signature-sandwiches", "sandwichItems", ["Turkey Club", "Tuna Salad", "Egg Salad", "Chicken Pesto & Mozzarella"]],
  ["mini-pancakes", "pancakeItems", ["Nutella & Strawberry", "Syrup & Powdered Sugar", "Oreo & Chocolate Sauce"]],
] as const;
for (const [id, variable, expectedNames] of expectedSections) {
  const list = boulevard.match(new RegExp(
    String.raw`^([\t ]*)(?:export )?const ${variable}(?:\s*:\s*VenueMenuItem\[\])?\s*=\s*\[([\s\S]*?)^\1\]\s*(?:as const)?;`,
    "m",
  ));
  assert.ok(list, `Missing Boulevard item list: ${variable}`);
  assert.deepEqual(
    [...list[2].matchAll(/\bname: "([^"]+)"/g)].map((match) => match[1]),
    expectedNames,
    `Unexpected items in Boulevard section: ${id}`,
  );
  const itemProp = variable === "signatureItems" ? "{[...signatureItems]}" : `{${variable}}`;
  const sectionTags = (boulevard.match(/<VenueMenuSection\b[^>]*\/>/g) ?? [])
    .filter((tag) => tag.includes(`id="${id}"`));
  assert.equal(sectionTags.length, 1, `Expected one Boulevard section: ${id}`);
  assert.ok(sectionTags[0].includes(`items=${itemProp}`), `Wrong item list for ${id}`);
}
assert.doesNotMatch(boulevard, /BodegaMenuItems|BodegaMenuNav|FallSessions|Holland|publishedBusinessDetails|BodegaGuestNoteForm|priceLabel|\$\d|<form/);
for (const asset of ["review/bodega-round-seal-review.webp", "menu/premium/cafecito.webp"]) {
  assert.ok(existsSync(`public/assets/bodega/${asset}`), `Missing Bodega asset: ${asset}`);
}
assert.match(meta, /siteName: "Bodega Café"/);
assert.match(meta, /const url = "https:\/\/bodegacafe757\.com\/m\/bodega-location-2";/);
assert.match(meta, /canonical: url/);
assert.match(meta, /images: \[\{ url: image, alt: "Bodega Café seal" \}\]/);
assert.doesNotMatch(meta, /og\.png|Fina Calle OS/);
console.log("Bodega menus: matching shell, seven Boulevard menu sections, exact location-specific Dash URLs, and Bodega social metadata.");
