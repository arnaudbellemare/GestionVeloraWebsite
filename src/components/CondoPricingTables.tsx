import { getCondoPricingTables, type CondoPricingTable } from "../data/condoPricing";

function PricingTable({ table }: { table: CondoPricingTable }) {
  const numeric = table.id === "condo-size-pricing";
  return (
    <div className="overflow-x-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-nd-primary" role="region" aria-label={table.caption} tabIndex={0}>
      <table id={table.id} className="w-full min-w-[42rem] border-collapse text-left font-sans text-base leading-relaxed">
        <caption className="caption-top pb-4 text-left text-lg font-semibold text-nd-display">{table.caption}</caption>
        <thead className="border-y border-nd-border bg-nd-surface">
          <tr>{table.columns.map((column) => <th key={column} scope="col" className="p-4 align-top text-sm font-semibold text-nd-display">{column}</th>)}</tr>
        </thead>
        <tbody>
          {table.rows.map(([item, included, extra]) => (
            <tr key={item} className="border-b border-nd-border">
              <th scope="row" className={`p-4 align-top font-medium text-nd-display ${numeric ? "tabular-nums" : "w-1/4"}`}>{item}</th>
              <td className={`p-4 align-top text-nd-secondary ${numeric ? "tabular-nums whitespace-nowrap" : "w-1/3"}`}>{included}</td>
              <td className={`p-4 align-top text-nd-secondary ${numeric ? "tabular-nums whitespace-nowrap" : ""}`}>{extra}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Pure component also rendered by the static build; prices and qualifications cannot drift. */
export function CondoPricingTables({ locale }: { locale: "fr" | "en" }) {
  const content = getCondoPricingTables(locale);
  return (
    <section id="condo-pricing-details" aria-labelledby="condo-pricing-details-title" className="space-y-8">
      <div className="max-w-3xl">
        <h2 id="condo-pricing-details-title" className="font-sans text-2xl lg:text-3xl font-semibold tracking-[-0.015em] text-nd-display">{content.heading}</h2>
        <p className="mt-3 font-sans text-base leading-relaxed text-nd-secondary">{content.intro}</p>
      </div>
      <div className="space-y-3">
        <PricingTable table={content.sizeTable} />
        <p className="max-w-3xl font-sans text-sm leading-relaxed text-nd-secondary">{content.exampleNote}</p>
      </div>
      <PricingTable table={content.scopeTable} />
      <aside id="condo-pricing-quote-notes" aria-labelledby="condo-pricing-quote-title" className="border-y border-nd-border py-6 max-w-3xl">
        <h3 id="condo-pricing-quote-title" className="font-sans text-lg font-semibold text-nd-display">{content.notesHeading}</h3>
        <ul className="mt-3 list-disc pl-5 space-y-2 font-sans text-base leading-relaxed text-nd-secondary">
          {content.notes.map((note) => <li key={note}>{note}</li>)}
        </ul>
      </aside>
      <p className="font-sans text-sm leading-relaxed text-nd-secondary">
        {content.updatedLabel}{" "}<time dateTime={content.dateModified}>{content.updatedDate}</time>. {content.sourcesLabel}{" "}
        {content.sources.map((source, index) => <span key={source.href}>{index > 0 ? " · " : ""}<a href={source.href} className="underline underline-offset-4 hover:text-nd-display">{source.label}</a></span>)}
      </p>
    </section>
  );
}
