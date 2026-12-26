// Run from APP/web. All network, mail, storage, framework callbacks and env are fixtures.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { webcrypto } from "node:crypto";
import ts from "typescript";

const env = { FC_ADS_MODE: "validate", FC_ADS_PIXEL_ID: "pixel-test", FC_ADS_API_KEY: "fake-key" };
const posts = [], pending = [], logs = [];
let responses = [200];
let stored = true, mailed = true, record;
function load(file, imports = {}) {
  const exports = {};
  const code = ts.transpileModule(readFileSync(file, "utf8"), {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
  }).outputText;
  vm.runInNewContext(code, {
    exports, process: { env }, URL, URLSearchParams, AbortSignal, crypto: webcrypto, setTimeout,
    console: { info: (...args) => logs.push(args) },
    require(name) {
      if (!Object.hasOwn(imports, name)) throw new Error("Unexpected import " + name);
      return imports[name];
    },
    fetch: async (url, options) => {
      posts.push({ url: url.href, ...options });
      const status = responses.shift() ?? 200;
      if (status === "offline") throw new Error("never log this");
      return new Response(null, { status });
    },
  }, { filename: file });
  return exports;
}

const campaign = load("src/lib/restaurant-ads/campaign.ts");
const conversions = load("src/lib/restaurant-ads/conversions.ts", {
  "server-only": {}, "./campaign": campaign,
});
const route = load("src/app/api/customer-requests/route.ts", {
  "next/server": { after: fn => pending.push(fn), NextResponse: Response },
  "@/lib/restaurant-ads/conversions": conversions,
  "@/lib/requests/receipt": load("src/lib/requests/receipt.ts"),
  "@/lib/requests/intake": {
    async persistChangeRequest(payload) { record = payload; return { persisted: stored }; },
    async sendChangeRequestEmail(payload) { assert.equal(payload, record); return { sent: mailed }; },
    async storeRequestAttachments() { return { stored: 0 }; },
  },
});
const origin = "https://finacalleos.com";
const tags = "?utm_source=chatgpt&utm_medium=paid&utm_campaign=fina_calle_qr_menus";
const page = origin + "/for-restaurants";
const sourcePage = "for-restaurants package inquiry";
const referer = page + tags + "&oppref=click%2Bfixture%3D&extra=private";
async function submit({ headers = {}, fields = {}, status = 200, count = 0 } = {}) {
  const form = new FormData();
  for (const [name, value] of Object.entries({
    sourcePage, requestType: "Question for AMMA", priority: "Normal",
    businessName: "Private café", contactName: "Private owner", contactInfo: "owner@example.invalid",
    message: "Private note", measureAd: env.FC_ADS_MODE, ...fields,
  })) for (const item of [value].flat()) form.append(name, item);
  record = undefined;
  posts.length = 0;
  const res = await route.POST(new Request(origin + "/api/customer-requests", {
    method: "POST", headers: { origin, referer, ...headers }, body: form,
  }));
  assert.equal(res.status, status);
  assert.equal(posts.length, 0, "reporting cannot delay the response");
  assert.equal(pending.length, count);
  for (const fn of pending.splice(0)) await fn();
  return res.json();
}

for (const headers of [
  { dnt: "1" }, { "sec-gpc": "1" }, { cookie: "other=0; traffic_internal=1" },
  { origin: "https://other.invalid" }, { referer: "garbage" }, { referer: page },
  { referer: "https://other.invalid/for-restaurants" + tags }, { referer: origin + "/owner" + tags },
  ...["&qa=1", "&utm_source=x", "&oppref=x", "&traffic_qa=1", "&e2e=1"].map(suffix => ({ referer: referer + suffix })),
  { referer: page + tags + "&oppref=person%40example.invalid" },
]) {
  await submit({ headers });
  assert.equal(record.sourcePage, sourcePage);
}
await submit({ fields: { measureAd: [] } });
await submit({ fields: { measureAd: ["validate", "validate"] } });
await submit({ fields: { sourcePage: "request-update" } });
await submit({ fields: { requestType: "Menu/content update" } });
await submit({ fields: { company: "trap" } });
await submit({ fields: { contactInfo: "" }, status: 400 });
stored = mailed = false;
await submit({ status: 503 });
stored = true;
env.FC_ADS_MODE = "local";
env.VERCEL_ENV = "production";
for (const path of ["/for-restaurants", "/es/para-restaurantes"]) {
  const headers = { referer: origin + path + tags };
  const result = await submit({ headers });
  assert.equal(result.ok, true);
  assert.match(record.sourcePage, /Fina Calle QR Menus/);
  assert.equal(posts.length, 0);
  await submit({ headers, fields: { measureAd: [] } });
  assert.equal(record.sourcePage, sourcePage);
  await submit({ headers: { ...headers, "sec-gpc": "1" } });
  assert.equal(record.sourcePage, sourcePage);
}
await submit();
assert.doesNotMatch(JSON.stringify(record), /oppref|click\+fixture/);
assert.equal(posts.length, 0);
assert.equal(await conversions.reportRestaurantLead({mode: "local"}, Date.now()), "disabled");
assert.equal(posts.length, 0);
env.FC_ADS_MODE = "off";
await submit();
env.FC_ADS_MODE = "live";
env.VERCEL_ENV = "preview";
await submit();
env.FC_ADS_MODE = "validate";
for (const [saved, emailed] of [[true, true], [false, true], [true, false]]) {
  stored = saved;
  mailed = emailed;
  const result = await submit({ count: 1 });
  assert.equal(result.ok, true);
  assert.equal(posts.length, 1);
  assert.match(record.sourcePage, /Fina Calle QR Menus/);
  assert.doesNotMatch(JSON.stringify(record), /oppref|click\+fixture/);
  const request = posts[0];
  assert.equal(request.url, "https://bzr.openai.com/v1/events?pid=pixel-test");
  assert.equal(request.headers.Authorization, "Bearer fake-key");
  assert.equal(request.redirect, "error");
  const payload = JSON.parse(request.body);
  const [{ id, timestamp_ms }] = payload.events;
  assert.notEqual(id, result.referenceId);
  assert.ok(id && Number.isInteger(timestamp_ms));
  assert.deepEqual(payload, { validate_only: true, events: [{
    id, timestamp_ms, type: "lead_created", action_source: "web", source_url: page,
    oppref: "click+fixture=", opt_out: true, data: { type: "customer_action" },
  }] });
}
env.FC_ADS_MODE = "live";
env.VERCEL_ENV = "production";
for (const measureAd of ["local", "validate", "yes"]) {
  await submit({ fields: { measureAd } });
  assert.equal(record.sourcePage, sourcePage);
}
await submit({ count: 1, headers: { referer: page + tags } });
assert.equal(posts.length, 0);
assert.match(record.sourcePage, /Fina Calle QR Menus/);
responses = [503, 200];
await submit({ count: 1, headers: { referer: origin + "/es/para-restaurantes" + tags + "&oppref=fixture" } });
assert.equal(posts.length, 2);
assert.equal(posts[0].body, posts[1].body);
const live = JSON.parse(posts[0].body);
assert.equal(live.validate_only, false);
assert.equal(live.events[0].source_url, origin + "/es/para-restaurantes");
assert.equal(live.events[0].oppref, "fixture");
responses = [400];
await submit({ count: 1 });
assert.equal(posts.length, 1);
responses = ["offline", "offline"];
assert.equal((await submit({ count: 1 })).ok, true);
assert.equal(posts.length, 2);
env.FC_ADS_API_KEY = "";
await submit({ count: 1 });
assert.equal(posts.length, 0);
assert.doesNotMatch(JSON.stringify(logs), /fake-key|fixture|private|never log|AMMA-/i);
console.log("PASS — restaurant opt-in, receipt gates, payload minimization, locale, retry and outage isolation");
