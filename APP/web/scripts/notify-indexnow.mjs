// Operator tool only. No build, preview or scheduled job submits URLs.
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";

const origin = "https://finacalleos.com";
const args = process.argv.slice(2);
const submit = args[0] === "--submit";
const paths = [...new Set(submit ? args.slice(1) : args)];
assert.ok(paths.length, "Supply changed public paths, e.g. /for-restaurants");
for (const path of paths) {
  assert.match(path, /^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/, "Use simple paths only");
}
const urls = paths.map((path) => origin + path);
const files = readdirSync(new URL("../src/app/", import.meta.url))
  .filter((name) => /^[0-9a-f]{32}\.txt$/.test(name));
assert.equal(files.length, 1, "Expected one public IndexNow proof route");
const key = files[0].slice(0, -4);
const keyLocation = origin + "/" + files[0];

async function readPublic(url) {
  const response = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(15000) });
  assert.equal(response.status, 200, "Could not verify " + url);
  assert.doesNotMatch(response.headers.get("x-robots-tag") ?? "", /noindex/i);
  return response.text();
}

const sitemap = await readPublic(origin + "/sitemap.xml");
for (const url of urls) {
  assert.ok(sitemap.includes("<loc>" + url + "</loc>"), "Outside public sitemap: " + url);
}
assert.equal((await readPublic(keyLocation)).trim(), key, "Live proof mismatch");
for (const url of urls) {
  const head = (await readPublic(url)).split("</head>")[0];
  const canonical = head.match(/rel="canonical" href="([^"]+)"/)?.[1];
  assert.equal(canonical && new URL(canonical).href, url, "Wrong canonical on " + url);
  assert.doesNotMatch(head, /<meta[^>]*name="robots"[^>]*noindex/i);
  console.log("Verified", url);
}

if (submit) {
  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST", redirect: "error", signal: AbortSignal.timeout(20000),
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(origin).host, key, keyLocation, urlList: urls }),
  });
  assert.ok([200, 202].includes(response.status), "IndexNow response " + response.status);
  console.log(response.status, response.status === 202 ? "Validation pending." : "Notification received.",
    "Indexing and placement remain unconfirmed.");
} else {
  console.log("Dry run. No URLs submitted.");
}
