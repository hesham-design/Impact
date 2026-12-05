import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getInsight, getInsights } from "@/lib/insights";
import { categoryLabel } from "@/lib/categories";
import { pageMetadata, absoluteUrl } from "@/lib/seo";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Container, TextLink } from "@/components/ui";
import { InsightCard } from "@/components/cards";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";

export function generateStaticParams() {
  return getInsights().map((i) => ({ slug: i.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const i = getInsight(slug);
  if (!i) return {};
  const meta = pageMetadata({ title: i.title, description: i.description, path: `/insights/${i.slug}`, type: "article", noindex: i.draft });
  return { ...meta, openGraph: { ...meta.openGraph, type: "article", publishedTime: i.date, authors: [i.authorName] } };
}

// Each insight category links to its most relevant expertise page.
const related: Record<string, string> = {
  "strategy-execution": "strategy-execution",
  "ceo-board-leadership": "ceo-board-advisory",
  "business-transformation": "business-transformation",
  "gcc-market-perspectives": "market-entry-growth",
  "organisational-performance": "business-transformation",
  "leadership-culture": "leadership-culture-performance",
};

const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default async function InsightPage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const i = getInsight(slug);
  if (!i) notFound();
  const svc = services.find((s) => s.slug === related[i.category]);
  const more = getInsights().filter((x) => x.slug !== i.slug).slice(0, 2);

  return (
    <>
      <article>
        <header className="on-dark bg-navy text-white">
          <Container className="pb-20 pt-14 sm:pt-16">
            <Breadcrumbs items={[{ label: "Insights", href: "/insights" }, { label: i.title, href: `/insights/${i.slug}` }]} />
            <p className="mb-5 text-[15px] font-semibold">
              <Link href={`/insights/category/${i.category}`} className="text-accent underline-offset-4 hover:underline">{categoryLabel(i.category)}</Link>
            </p>
            <h1 className="max-w-[900px] font-serif text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.08] tracking-[-0.01em]">{i.title}</h1>
            <p className="mt-7 max-w-[720px] text-lg text-on-navy sm:text-xl">{i.description}</p>
            <p className="mt-8 text-sm text-on-navy-muted">
              {i.authorName} <span aria-hidden="true">/</span> <time dateTime={i.date}>{fmt(i.date)}</time> <span aria-hidden="true">/</span> {i.readingMinutes} min read
            </p>
            {i.draft ? (
              <p className="mt-6 inline-block rounded-[2px] bg-accent px-3 py-1 text-sm font-semibold text-navy">Draft for editorial approval. Not visible on the live site.</p>
            ) : null}
          </Container>
        </header>
        <Container className="py-20 sm:py-24">
          <div className="article-body" dangerouslySetInnerHTML={{ __html: i.html }} />
          {svc ? (
            <aside className="mt-20 max-w-[68ch] border-t border-navy pt-8">
              <p className="text-sm font-semibold text-steel">Related expertise</p>
              <p className="mt-2 font-serif text-2xl">{svc.title}</p>
              <p className="mt-2 text-base text-steel">{svc.summary}</p>
              <div className="mt-5"><TextLink href={`/expertise/${svc.slug}`}>Explore {svc.title}</TextLink></div>
            </aside>
          ) : null}
        </Container>
      </article>

      {more.length ? (
        <section className="bg-mist">
          <Container className="py-20 sm:py-24">
            <h2 className="mb-12 font-serif text-[clamp(1.75rem,3vw,2.5rem)]">More perspectives</h2>
            <div className="flex flex-wrap gap-x-8 gap-y-14">{more.map((m) => <InsightCard key={m.slug} insight={m} />)}</div>
          </Container>
        </section>
      ) : null}

      <CtaBand title="Facing this challenge in your organisation?" />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: i.title,
          description: i.description,
          datePublished: i.date,
          author: { "@type": "Person", name: i.authorName },
          publisher: { "@id": `${site.url}/#organization` },
          mainEntityOfPage: absoluteUrl(`/insights/${i.slug}`),
          articleSection: categoryLabel(i.category),
        }}
      />
    </>
  );
}
