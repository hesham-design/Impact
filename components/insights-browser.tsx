"use client";

import { useMemo, useState } from "react";
import type { InsightMeta } from "@/lib/insights";
import { categories } from "@/lib/categories";
import { InsightCard } from "./cards";

export function InsightsBrowser({ insights }: { insights: InsightMeta[] }) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<string>("all");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return insights.filter(
      (i) => (cat === "all" || i.category === cat) && (!q || `${i.title} ${i.description}`.toLowerCase().includes(q)),
    );
  }, [insights, query, cat]);

  const chip = (active: boolean) =>
    `min-h-11 rounded-[2px] border px-4 text-[15px] font-medium transition-colors ${
      active ? "border-navy bg-navy text-white" : "border-rule bg-white text-navy hover:border-navy"
    }`;

  return (
    <div>
      <div className="flex flex-col gap-6">
        <div className="max-w-[520px]">
          <label htmlFor="insight-search" className="mb-2 block text-sm font-semibold">Search insights</label>
          <input
            id="insight-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="For example, restructuring"
            className="min-h-12 w-full rounded-[2px] border border-[#8796AA] bg-white px-4 text-base"
          />
        </div>
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={cat === "all"} className={chip(cat === "all")} onClick={() => setCat("all")}>All</button>
          {categories.map((c) => (
            <button key={c.slug} type="button" aria-pressed={cat === c.slug} className={chip(cat === c.slug)} onClick={() => setCat(c.slug)}>
              {c.label}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-10 text-sm text-steel" aria-live="polite">{results.length === 1 ? "1 insight" : `${results.length} insights`}</p>
      {results.length ? (
        <div className="mt-6 flex flex-wrap gap-x-8 gap-y-14">
          {results.map((i) => <InsightCard key={i.slug} insight={i} headingLevel="h2" />)}
        </div>
      ) : (
        <p className="mt-6 text-lg text-ink-soft">No insights match that search yet. Try a broader term, or choose another category.</p>
      )}
    </div>
  );
}
