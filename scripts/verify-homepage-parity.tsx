/** Compare production HTML with the actual React homepage components. Build first. */
import assert from "node:assert/strict";
import React from "react";
import { readFileSync } from "node:fs";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import i18n from "../src/i18n/index.js";
import { LocaleProvider } from "../src/context/LocaleContext.js";
import { HeroSection } from "../src/components/HeroSection.js";
import { StatsSection } from "../src/components/StatsSection.js";
import { FAQSection } from "../src/components/FAQSection.js";
import { CountUp } from "../src/components/CountUp.js";
import { fr } from "../src/i18n/fr.js";
import { en } from "../src/i18n/en.js";

const statValues = ["200+", "10+", "98%", "24/7", "100%"];
const statKeys = ["units", "buildings", "occupancy", "response", "transparency"] as const;

function text(html: string): string {
  return html
    .replace(/<span[^>]*aria-hidden="true"[^>]*>[^<]*<\/span>/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&(#x[\da-f]+|#\d+|amp|quot|apos|lt|gt);/gi, (_, entity: string) => {
      if (entity.startsWith("#x")) return String.fromCodePoint(parseInt(entity.slice(2), 16));
      if (entity.startsWith("#")) return String.fromCodePoint(Number(entity.slice(1)));
      return ({ amp: "&", quot: '"', apos: "'", lt: "<", gt: ">" } as Record<string, string>)[entity];
    })
    .replace(/\s+/g, " ")
    .trim();
}

function section(html: string, id: string): string {
  const content = html.match(new RegExp(`<section[^>]*id="${id}"[^>]*>([\\s\\S]*?)</section>`))?.[1];
  assert.ok(content, `Missing #${id} section`);
  return content;
}

for (const locale of ["fr", "en"] as const) {
  test(`${locale} homepage parity`, async (t) => {
    await i18n.changeLanguage(locale);
    const raw = readFileSync(locale === "fr" ? "dist/index.html" : "dist/en/index.html", "utf8");
    const rendered = renderToStaticMarkup(
      <StaticRouter location={locale === "fr" ? "/" : "/en/"}>
        <LocaleProvider><HeroSection /><StatsSection /><FAQSection /></LocaleProvider>
      </StaticRouter>,
    );
    await t.test("headline and subtitle match the React hero", () => {
      const rawH1 = raw.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1];
      const reactH1 = rendered.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1];
      assert.ok(rawH1 && reactH1, "Both versions must have a headline");
      assert.equal(text(rawH1), text(reactH1));
      const copy = locale === "fr" ? fr : en;
      assert.ok(text(raw).includes(copy.hero.subtitle), "Raw HTML must include the hero subtitle");
    });
    await t.test("all seven FAQ answers match React and JSON-LD", () => {
      const rawFaq = section(raw, "faq");
      assert.equal(text(rawFaq), text(section(rendered, "faq")));
      const schemas = [...raw.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
        .flatMap(([, block]) => { const s = JSON.parse(block); return s["@graph"] ?? [s]; });
      const faq = schemas.find((s) => s["@type"] === "FAQPage");
      assert.equal(faq?.mainEntity.length, 7, "All seven FAQ answers must be in the schema");
      for (const item of faq.mainEntity) {
        assert.ok(text(rawFaq).includes(item.name), `Missing FAQ question: ${item.name}`);
        assert.ok(text(rawFaq).includes(text(item.acceptedAnswer.text)), `Missing FAQ answer: ${item.name}`);
      }
    });
    await t.test("all five stat values and labels are in the raw HTML", () => {
      const rawStats = section(raw, "proof-stats");
      const copy = locale === "fr" ? fr : en;
      assert.deepEqual([...rawStats.matchAll(/<dd\b[^>]*>([\s\S]*?)<\/dd>/g)].map((m) => text(m[1])), statValues);
      for (const key of statKeys) {
        assert.ok(text(rawStats).includes(copy.stats[key]), `Missing stat label: ${key}`);
        assert.ok(text(section(rendered, "proof-stats")).includes(copy.stats[key]), `React stat label missing: ${key}`);
      }
    });
  });
}

test("counters expose their final values before effects or scrolling", () => {
  for (const value of statValues) {
    const html = renderToStaticMarkup(<CountUp value={value} />);
    assert.equal(text(html), value, `Initial counter must expose ${value}, not zero`);
  }
});
