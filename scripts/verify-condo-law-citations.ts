/** Published legal claims, not a blanket ban on valid Loi 141 insurance references. Build first. */
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { blogPosts } from "../src/data/blog.js";
import { fr } from "../src/i18n/fr.js";
import { en } from "../src/i18n/en.js";
import { getPricingContent } from "../src/data/pricing.js";

const correctedArticles = [
  "avenir-gestion-immobiliere-intelligente-2026",
  "maintenance-preventive-economise-millions",
  "gestion-copropriete-montreal-reglementation",
  "syndicat-copropriete-fonctionnement", "cout-gestionnaire-copropriete-montreal",
  "gestion-condo-autogestion-ou-gestionnaire", "loi-141-obligations-syndicat-copropriete",
  "obligations-conseil-administration-copropriete", "choisir-gestionnaire-condo-montreal",
];
for (const locale of ["fr", "en"] as const) {
  test(`${locale}: register access and reserve fund cite their Civil Code articles`, () => {
    const service = (locale === "fr" ? fr : en).services["syndicat-copropriete"];
    const register = service.faq.find(({ q }) => /registre|register/i.test(q));
    assert.ok(register, "Register FAQ must remain available");
    assert.match(register.a, /1070\b/);
    assert.match(register.a, /1070\.1\b/);
    assert.doesNotMatch(register.a, /141/);
    assert.match(JSON.stringify(getPricingContent(locale).syndicat.tiers), /1071/);
    const study = service.faq.find(({ q }) => /étude|reserve study/i.test(q));
    assert.ok(study, "Reserve-study FAQ must remain available");
    for (const fact of ["1071", "2025", "2028"]) assert.ok(study.a.includes(fact), `Study FAQ: missing ${fact}`);
    const route = `${locale === "en" ? "en/" : ""}services/syndicat-copropriete`;
    const html = readFileSync(`dist/${route}/index.html`, "utf8");
    const nodes = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
      .flatMap(([, block]) => { const schema = JSON.parse(block); return schema["@graph"] ?? [schema]; });
    const answers = nodes.filter((node) => node["@type"] === "FAQPage")
      .flatMap((node) => node.mainEntity).map((question) => question.acceptedAnswer.text);
    assert.ok(answers.includes(register.a), `${route}: FAQ JSON-LD differs from visible copy`);
    assert.ok(readFileSync(`dist/${route}.md`, "utf8").includes("1070.1"), `${route}: Markdown register citation missing`);
  });
  test(`${locale}: studies and logs have the correct reform and transition dates`, () => {
    for (const slug of ["syndicat-copropriete-fonctionnement", "gestion-condo-autogestion-ou-gestionnaire", "obligations-conseil-administration-copropriete"]) {
      const content = JSON.stringify(blogPosts.find((p) => p.slug === slug)![locale]);
      for (const fact of ["1070.2", "1071", "2019", "2025", "2028"]) assert.ok(content.includes(fact), `${slug}: missing ${fact}`);
      assert.doesNotMatch(content, /(?:Loi|Law|Bill) 16 \(2020\)|(?:Loi|Law) 141 \(2022\)/);
    }
    const insurance = JSON.stringify(blogPosts.find((p) => p.slug === "loi-141-obligations-syndicat-copropriete")![locale]);
    for (const fact of ["141", "2018", "1070", "1071.1", "1073"]) assert.ok(insurance.includes(fact), `Insurance guidance lost ${fact}`);
  });
  test(`${locale}: corrected articles publish full sourced text and matching revision dates`, () => {
    for (const slug of correctedArticles) {
      const route = `${locale === "en" ? "en/" : ""}blog/${slug}`;
      const post = blogPosts.find((p) => p.slug === slug)!;
      const html = readFileSync(`dist/${route}/index.html`, "utf8");
      const md = readFileSync(`dist/${route}.md`, "utf8");
      for (const output of [html, md]) {
        assert.ok(output.includes("publicationsduquebec.gouv.qc.ca"), `${route}: official Code citation missing`);
        assert.ok(output.includes("quebec.ca/habitation-territoire/achat-vente/condos-coproprietes/mesures-coproprietes"), `${route}: official reform source missing`);
        assert.ok(output.includes(post.dateModified), `${route}: revision date missing`);
      }
      const visibleText = html.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&")
        .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, "");
      for (const section of post[locale].sections) {
        for (const paragraph of section.paragraphs) {
          const expected = (typeof paragraph === "string" ? paragraph : paragraph
            .map((segment) => typeof segment === "string" ? segment : segment.text).join(""))
            .replace(/\s+/g, "");
          assert.ok(visibleText.includes(expected), `${route}: incomplete paragraph under ${section.heading}`);
        }
      }
      assert.equal(post.dateModified, "2026-11-29");
    }
  });
}
function htmlFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? htmlFiles(path) : entry.name.endsWith(".html") ? [path] : [];
  });
}
const obsolete = /Loi 141 reserve fund compliance|(?:Gestion du fonds de prévoyance|Reserve fund management) \(Loi 141\)|(?:Loi|Law|Bill) 16 \(2020\)|(?:Loi|Law) 141 \(2022\)|C-6\.1/;
test("all emitted HTML and structured data omit the identified inaccurate citations", () => {
  const files = htmlFiles("dist");
  assert.ok(files.length > 100, "Build the complete site before testing");
  for (const file of files) assert.doesNotMatch(readFileSync(file, "utf8"), obsolete, file);
});

test("AI-facing FAQ and llms mirrors use the verified reserve-study rules", () => {
  for (const path of ["public/ai/faq.json", "dist/ai/faq.json", "public/llms.txt", "dist/llms.txt"]) {
    const content = readFileSync(path, "utf8");
    assert.doesNotMatch(content, obsolete, path);
    for (const fact of ["1071", "2019", "2025", "2028"]) assert.ok(content.includes(fact), `${path}: missing ${fact}`);
  }
});
