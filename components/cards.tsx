import Link from "next/link";
import type { Service } from "@/content/services";
import type { InsightMeta } from "@/lib/insights";
import { categoryLabel } from "@/lib/categories";
import { ArrowIcon } from "./ui";

export function ServiceCard({ service, headingLevel = "h3" }: { service: Service; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  const dark = service.flagship;
  return (
    <Link
      href={`/expertise/${service.slug}`}
      className={`group flex min-w-0 flex-[1_1_340px] flex-col gap-4 rounded-[2px] p-9 transition-colors duration-200 sm:p-10 ${
        dark ? "on-dark bg-navy text-white hover:bg-midnight" : "border border-rule bg-white text-navy hover:border-navy"
      }`}
    >
      {dark ? <span className="text-sm font-semibold text-accent">Flagship capability</span> : null}
      <H className="font-serif text-[28px] leading-[1.2]">{service.title}</H>
      <p className={`text-base ${dark ? "text-on-navy" : "text-steel"}`}>{service.summary}</p>
      <span className={`mt-auto inline-flex items-center gap-2 pt-3 text-[15px] font-semibold ${dark ? "text-white" : "text-signal"}`}>
        Explore<span className="sr-only"> {service.title}</span>
        <ArrowIcon />
      </span>
    </Link>
  );
}

export function InsightCard({ insight, headingLevel = "h3" }: { insight: InsightMeta; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <article className="group relative flex min-w-0 flex-[1_1_320px] flex-col gap-4 border-t border-navy pt-6">
      <p className="text-sm font-semibold text-signal">{categoryLabel(insight.category)}</p>
      <H className="font-serif text-[26px] leading-[1.25]">
        <Link href={`/insights/${insight.slug}`} className="underline-offset-4 after:absolute after:inset-0 group-hover:underline">
          {insight.title}
        </Link>
      </H>
      <p className="text-base text-steel">{insight.description}</p>
      <p className="mt-auto text-sm text-steel">
        {insight.readingMinutes} min read
        {insight.draft ? <span className="ms-3 rounded-[2px] bg-mist px-2 py-0.5 font-semibold text-signal">Draft</span> : null}
      </p>
    </article>
  );
}
