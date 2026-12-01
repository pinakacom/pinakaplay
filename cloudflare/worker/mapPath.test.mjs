import test from "node:test";
import assert from "node:assert/strict";
import worker, { mapPath, retiredSection } from "./index.js";

const labs = "labs.pinakaplay.cloud";
const shop = "shop.pinakaplay.cloud";

test("site root", () => {
  assert.deepEqual(mapPath(labs, "/"), { site: "labs", path: "/labs/" });
});

test("inner page gains a trailing slash", () => {
  assert.deepEqual(mapPath(labs, "/erp"), { site: "labs", path: "/labs/erp/" });
});

test("already-slashed path is unchanged", () => {
  assert.deepEqual(mapPath(labs, "/erp/"), { site: "labs", path: "/labs/erp/" });
});

test("nested page", () => {
  assert.deepEqual(mapPath(shop, "/solutions/d2c"), {
    site: "shop",
    path: "/shop/solutions/d2c/",
  });
});

test("assets stay at the apex root", () => {
  assert.deepEqual(mapPath(labs, "/_next/static/chunks/a.js"), {
    site: "labs",
    path: "/_next/static/chunks/a.js",
  });
  assert.deepEqual(mapPath(labs, "/media/pexels/team-standing-600.webp"), {
    site: "labs",
    path: "/media/pexels/team-standing-600.webp",
  });
  assert.deepEqual(mapPath(labs, "/brand/pinaka-mark.png"), {
    site: "labs",
    path: "/brand/pinaka-mark.png",
  });
});

test("root files stay at the apex root", () => {
  assert.deepEqual(mapPath(labs, "/robots.txt").path, "/robots.txt");
  assert.deepEqual(mapPath(labs, "/icon.png").path, "/icon.png");
});

test("sitemap is per site, so each host lists only its own URLs", () => {
  assert.deepEqual(mapPath(labs, "/sitemap.xml"), { site: "labs", path: "/labs/sitemap.xml" });
});

test("social card is a file, not a route", () => {
  assert.deepEqual(mapPath(labs, "/opengraph-image"), {
    site: "labs",
    path: "/labs/opengraph-image",
  });
});

test("a file under the site is not given a trailing slash", () => {
  assert.deepEqual(mapPath(labs, "/erp/index.html").path, "/labs/erp/index.html");
});

test("already-prefixed path is not prefixed twice", () => {
  assert.deepEqual(mapPath(labs, "/labs/erp/"), { site: "labs", path: "/labs/erp/" });
  assert.deepEqual(mapPath(labs, "/labs"), { site: "labs", path: "/labs/" });
});

test("apex and unknown hosts pass through", () => {
  assert.deepEqual(mapPath("pinakaplay.cloud", "/about/"), {
    site: null,
    path: "/about/",
  });
  assert.deepEqual(mapPath("example.com", "/x"), { site: null, path: "/x" });
});

test("idempotent: mapping a mapped path changes nothing", () => {
  const first = mapPath(labs, "/erp");
  const second = mapPath(labs, first.path);
  assert.equal(second.path, first.path);
});

test("old business pages have a matching in-page destination", () => {
  assert.equal(retiredSection("labs", "/erp/"), "erp");
  assert.equal(retiredSection("shop", "/solutions/d2c"), "solutions-d2c");
  assert.equal(retiredSection("books", "/health-check"), "health-check");
  assert.equal(retiredSection("books", "/finance-accounting/"), "bookkeeping");
  assert.equal(retiredSection("labs", "/_next/static/a.js"), null);
  assert.equal(retiredSection("group", "/about"), null);
});

test("retired F&A URL redirects to the surviving bookkeeping section", async () => {
  const res = await worker.fetch(new Request("https://books.pinakaplay.cloud/finance-accounting/?source=old"));
  assert.equal(res.status, 301);
  assert.equal(res.headers.get("Location"), "https://books.pinakaplay.cloud/?source=old#bookkeeping");
});

test("old page URL redirects before fetching the origin, preserving query", async () => {
  const res = await worker.fetch(new Request("https://shop.pinakaplay.cloud/solutions/d2c/?campaign=1"));
  assert.equal(res.status, 301);
  assert.equal(res.headers.get("Location"), "https://shop.pinakaplay.cloud/?campaign=1#solutions-d2c");
});
