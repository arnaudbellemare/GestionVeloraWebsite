/** Local regression check of emitted dates. Run after `npm run build`. */
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { blogPosts } from "../src/data/blog.js";
import { COMPARISON_PAGES } from "../src/data/comparisons.js";

const origin = "https://www.gestionvelora.com";
const expected = new Map([
  ["/", "2026-12-01"],
  ["/en/", "2026-12-01"],
  ["/terms", "2026-08-30"],
  ["/en/terms", "2026-08-30"],
  ["/tarifs", "2026-12-01"],
  ["/en/tarifs", "2026-12-01"],
  ["/services/syndicat-copropriete", "2026-12-01"],
  ["/en/services/syndicat-copropriete", "2026-12-01"],
  ["/services/gestion-condo", "2026-12-01"],
  ["/en/services/gestion-condo", "2026-12-01"],
  ["/changer-de-gestionnaire-copropriete", "2026-12-01"],
  ["/en/switching-condo-manager", "2026-12-01"],
]);
for (const [prefix, records] of [["blog", blogPosts], ["compare", COMPARISON_PAGES]] as const) {
  for (const record of records) {
    expected.set(`/${prefix}/${record.slug}`, record.dateModified);
    expected.set(`/en/${prefix}/${record.slug}`, record.dateModified);
  }
}

// These pages changed their pricing in commit 3a1475b, independently of a build.
for (const slug of ["gestionnaire-vs-autogestion-condo", "meilleures-alternatives-gestion-immobiliere-montreal"]) {
  assert.equal(COMPARISON_PAGES.find((page) => page.slug === slug)?.dateModified, "2026-11-25", `${slug}: pricing revision date`);
}

let dated = 0;
let undated = 0;
for (const file of ["public/sitemap.xml", "dist/sitemap.xml"]) {
  const xml = readFileSync(file, "utf8");
  const entries = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)];
  assert.ok(entries.length > 0, `${file}: no URLs tested`);
  for (const [, entry] of entries) {
    const loc = entry.match(/<loc>([^<]+)<\/loc>/)?.[1];
    assert.ok(loc?.startsWith(origin), `${file}: missing URL`);
    const path = loc.slice(origin.length);
    const lastmod = entry.match(/<lastmod>([^<]*)<\/lastmod>/)?.[1];
    assert.equal(lastmod, expected.get(path), `${file}: ${path} must use its editorial date or omit lastmod`);
    if (lastmod) dated++; else undated++;
  }
  for (const path of expected.keys()) {
    assert.ok(entries.some(([, entry]) => entry.includes(`<loc>${origin}${path}</loc>`)), `${file}: missing dated route ${path}`);
  }
}

function indexFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? indexFiles(path) : entry.name === "index.html" ? [path] : [];
  });
}

let schemaDates = 0;
const pages = indexFiles("dist");
assert.ok(pages.length > 0, "No rendered pages tested");
for (const file of pages) {
  const html = readFileSync(file, "utf8");
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  assert.ok(canonical?.startsWith(origin), `${file}: no canonical URL`);
  const path = canonical.slice(origin.length);
  const date = expected.get(path);
  for (const [, block] of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    const schema = JSON.parse(block);
    const nodes = schema["@graph"] ?? [schema];
    for (const node of nodes) {
      if (node.dateModified !== undefined) {
        assert.notEqual(node["@type"], "WebSite", `${file}: a site-wide date must not masquerade as a page date`);
        assert.ok(date, `${file}: unsupported dateModified on ${node["@type"]}`);
        assert.equal(node.dateModified, date, `${file}: schema dateModified disagrees with page date`);
        schemaDates++;
      }
    }
  }
  if (date && (path === "/" || path === "/en/" || path.includes("/blog/") || path.includes("/compare/"))) {
    const locale = path.startsWith("/en/") ? "en-CA" : "fr-CA";
    const label = new Intl.DateTimeFormat(locale, { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }).format(new Date(`${date}T12:00:00Z`));
    assert.ok(html.includes(`<time datetime="${date}">${label}</time>`), `${file}: missing matching visible revision date`);
  }
  const markdownFile = join("dist", path.endsWith("/") ? `${path}index.md` : `${path}.md`);
  if (existsSync(markdownFile)) {
    const markdownDate = readFileSync(markdownFile, "utf8").match(/^last_modified: (.+)$/m)?.[1];
    assert.equal(markdownDate, date, `${markdownFile}: Markdown revision date disagrees with page`);
  }
}
assert.ok(schemaDates > 0, "No structured revision dates tested");
assert.ok(undated > 0, "No unknown-date sitemap entries tested");
console.log(`Content dates passed: ${pages.length} HTML pages, ${schemaDates} schema dates, ${dated} dated and ${undated} undated entries across both sitemaps.`);
