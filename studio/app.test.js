import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const items = JSON.parse(await readFile(new URL("./integrations.json", import.meta.url), "utf8"));
test("catalogue has 16 unique integrations", () => {
  assert.equal(items.length, 16);
  assert.equal(new Set(items.map(x => x.id)).size, items.length);
});
test("all five integration categories are represented", () => {
  const categories = new Set(items.map(x => x.category));
  for (const category of ["AI","Design","Development","Creative","Automation"]) assert.ok(categories.has(category));
});
test("every provider has required metadata and an HTTPS setup URL", () => {
  for (const item of items) {
    assert.ok(item.id && item.name && item.description && item.auth);
    assert.match(item.url, /^https:\/\//);
  }
});
test("dashboard exposes the main workspace modules", async () => {
  const html = await readFile(new URL("./index.html", import.meta.url), "utf8");
  for (const label of ["Overview","Projects","Integrations","Workflows","Asset library"]) assert.ok(html.includes(label));
  assert.ok(html.includes("localStorage"));
  assert.ok(html.includes("integrations.json"));
});