import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const root = "src/app/(internal)/demo/bodega";
const boulevardPath = "src/app/m/bodega-location-2";
const read = (file: string) => readFileSync(file, "utf8");
const holland = read(`${root}/bodega-menu-view.tsx`);
const seasonal = read(`${root}/holiday-lattes.tsx`);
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
assert.match(holland, /preserveControlledSeasonal = menu.state.mode === "live"/);
assert.match(holland, /<HolidayLattes id=\{preserveControlledSeasonal \? "holiday-lattes" : "fall-sessions"\}/);
assert.match(holland, /preserveControlledSeasonal \? <FallSessions drinks=\{menu.seasonal\} \/> : null/);
assert.match(nav, /id: holidayId, label: "Holiday"/);
assert.match(boulevard, /<HolidayLattes \/><VenueMenuSection/);
assert.match(boulevard, /href="#holiday-lattes">Holiday</);
assert.deepEqual([...seasonal.matchAll(/\bname: "([^"]+)"/g)].map((match) => match[1]), [
  "Santa’s Cookie", "White Xmas", "Coquito", "Polar Express", "Gingerbread Chai",
]);
assert.match(seasonal, /\{ name: "Gingerbread Chai" \}/);
assert.doesNotMatch(seasonal, /\bpriceLabel\b|\bpublicControl\b|art=|\$\d/);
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
assert.deepEqual([...boulevard.matchAll(/\bname: "([^"]+)"/g)].map((match) => match[1]), [
  "Bodega Cat", "Spanish Latte", "Coco Loco", "La Isla", "Canela Love",
]);
assert.match(boulevard, /items=\{\[\.\.\.signatureItems\]\}/);
assert.doesNotMatch(boulevard, /BodegaMenuItems|BodegaMenuNav|FallSessions|Holland|publishedBusinessDetails|BodegaGuestNoteForm|priceLabel|\$\d|<form/);
for (const asset of ["review/bodega-round-seal-review.webp", "menu/premium/cafecito.webp"]) {
  assert.ok(existsSync(`public/assets/bodega/${asset}`), `Missing Bodega asset: ${asset}`);
}
assert.match(meta, /siteName: "Bodega Café"/);
assert.match(meta, /canonical: url/);
assert.match(meta, /images: \[\{ url: image, alt: "Bodega Café seal" \}\]/);
assert.doesNotMatch(meta, /og\.png|Fina Calle OS/);
console.log("Bodega menus: matching shell, five Boulevard signatures, exact location-specific Dash URLs, and Bodega social metadata.");
