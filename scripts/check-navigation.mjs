import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const sections = {
  labs: ["ai-infrastructure", "erp", "product", "launchpad", "playbooks", "how-we-work"],
  shop: ["features", "solutions", "pricing", "integrations", "early-access"],
  studio: ["ai-content", "performance", "samples", "pricing"],
  books: ["bookkeeping", "finance-accounting", "fpa", "virtual-cfo", "pricing", "industries"],
};

for (const [site, menu] of Object.entries(sections)) {
  const html = readFileSync(`out/${site}/index.html`, "utf8");
  const sitemap = readFileSync(`out/${site}/sitemap.xml`, "utf8");

  for (const id of menu) {
    assert.ok(html.includes(`id="${id}"`), `${site}: missing #${id} content`);
    assert.ok(html.includes(`href="#${id}"`), `${site}: missing #${id} navigation`);
    assert.ok(html.includes(`data-nav-section="${id}"`), `${site}: missing #${id} scroll marker`);
  }
  for (const id of ["overview", "process", "proof", "trust", "questions"]) {
    assert.ok(html.includes(`id="${id}"`), `${site}: missing unlisted #${id} content`);
  }
  assert.ok(html.includes("data-nav-section=\"\""), `${site}: no unlisted scroll markers`);
  assert.ok(html.includes("<form"), `${site}: missing lead form`);
  assert.equal((sitemap.match(/<loc>/g) ?? []).length, 1, `${site}: retired detail URLs in sitemap`);
}

for (const id of ["overview", "services", "process", "proof", "trust", "questions"]) {
  const html = readFileSync("out/index.html", "utf8");
  assert.ok(html.includes(`id="${id}"`) && html.includes(`href="#${id}"`), `group: missing #${id}`);
}

const oldPage = readFileSync("out/labs/erp/index.html", "utf8");
assert.ok(oldPage.includes("noindex"), "legacy page must not be indexed");
assert.ok(oldPage.includes("http-equiv=\"refresh\""), "legacy page must redirect without JavaScript");
console.log("Navigation, supplemental content, forms, sitemap and legacy redirects: passed.");
