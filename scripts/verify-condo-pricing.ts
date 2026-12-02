/** Checks the public pricing tables in built HTML, React, and Markdown. Build first. */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

function text(html: string): string {
  return html.replace(/<[^>]+>/g, " ")
    .replace(/&(#x[\da-f]+|#\d+|amp|quot|apos|lt|gt);/gi, (_, e: string) => {
      if (e.startsWith("#x")) return String.fromCodePoint(parseInt(e.slice(2), 16));
      if (e.startsWith("#")) return String.fromCodePoint(Number(e.slice(1)));
      return ({amp:"&",quot:'"',apos:"'",lt:"<",gt:">"} as Record<string,string>)[e];
    }).replace(/\s+/g," ").trim();
}
function table(html: string, id: string): string {
  const value = html.match(new RegExp(`<table[^>]*id="${id}"[^>]*>([\\s\\S]*?)</table>`))?.[1];
  assert.ok(value, `Missing published table #${id}`);
  return value;
}
function rows(html: string): string[][] {
  return [...html.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g)]
    .map((m) => [...m[1].matchAll(/<t[hd]\b[^>]*>([\s\S]*?)<\/t[hd]>/g)].map((c) => text(c[1])));
}
// Small syndicates (6 to 12 units) can be quoted from $25; larger buildings keep the $33 floor.
const examples = [[6,25,150,216],[12,25,300,432],[20,33,660,720],[50,33,1650,1800],[100,33,3300,3600]];
for (const locale of ["fr","en"] as const) {
  for (const path of ["tarifs","services/syndicat-copropriete"]) {
    const route = `${locale === "en" ? "en/" : ""}${path}`;
    test(`${route}: verified rates, calculated totals, and missing-price flags`, () => {
      const html=readFileSync(`dist/${route}/index.html`,"utf8");
      const size=table(html,"condo-size-pricing");
      const scope=table(html,"condo-included-extra");
      const actual=rows(size).slice(1);
      const money=new Intl.NumberFormat(locale === "fr" ? "fr-CA" : "en-CA",{style:"currency",currency:"CAD",maximumFractionDigits:0});
      const range=(low:number,high:number)=>text(`${money.format(low)} ${locale === "fr" ? "à" : "to"} ${money.format(high)}`);
      assert.deepEqual(actual,examples.map(([units,rate,low,high])=>[String(units),range(rate,36),range(low,high)]));
      assert.ok(text(html).includes(locale === "fr" ? "25 $ par unité par mois" : "$25 per unit per month"),"Small-syndicate rate must be visible");
      assert.equal((size.match(/scope="col"/g)??[]).length,3,"Size table needs column headers");
      assert.equal((scope.match(/scope="col"/g)??[]).length,3,"Scope table needs column headers");
      assert.equal((size.match(/scope="row"/g)??[]).length,5,"Each size needs a row header");
      assert.ok(/<caption\b/.test(size)&&/<caption\b/.test(scope),"Both tables need captions");
      assert.ok(text(scope).includes(locale === "fr" ? "Factures des entrepreneurs" : "Contractor invoices"));
      assert.ok(text(scope).includes(locale === "fr" ? "sans majoration" : "without markup"));
      assert.ok(html.includes('id="condo-pricing-quote-notes"'),"Missing-price notes must be visible");
      assert.ok(text(html).includes(locale === "fr" ? "même fourchette" : "same range"),"Do not invent a price difference between plans");
      assert.ok(text(html).includes(locale === "fr" ? "Premium : montant non publié" : "Premium: amount not published"));
      assert.ok(text(html).includes(locale === "fr" ? "avant taxes" : "before taxes"));
      assert.ok(text(html).includes(locale === "fr" ? "exemples calculés" : "calculated examples"));
      assert.ok(!/40\s*\$|\$40/.test(text(size)),"Retired $40 rate must not return");
      const md=readFileSync(`dist/${route}.md`,"utf8");
      for(const row of actual)for(const cell of row)assert.ok(text(md).includes(cell),`Markdown missing ${cell}`);
    });
    test(`${route}: raw table content matches React`, async () => {
      const {CondoPricingTables}=await import("../src/components/CondoPricingTables.js");
      const html=readFileSync(`dist/${route}/index.html`,"utf8");
      const rendered=renderToStaticMarkup(createElement(CondoPricingTables,{locale}));
      for(const id of ["condo-size-pricing","condo-included-extra"]){
        assert.deepEqual(rows(table(html,id)),rows(table(rendered,id)),`${id} raw/React mismatch`);
      }
    });
  }
}
for(const path of ["services/location","services/airbnb"]){
  test(`${path}: condo tables stay on condo and pricing pages`,()=>{
    assert.ok(!readFileSync(`dist/${path}/index.html`,"utf8").includes('id="condo-size-pricing"'));
  });
}
