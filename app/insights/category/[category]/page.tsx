import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { categories } from "@/lib/categories";
import { getInsightsByCategory } from "@/lib/insights";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/page-hero";
import { Container, TextLink } from "@/components/ui";
import { InsightCard } from "@/components/cards";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/insights/category/[category]">): Promise<Metadata> {
  const { category } = await params;
  const c = categories.find((x) => x.slug === category);
  if (!c) return {};
  return pageMetadata({
    title: `${c.label} Insights`,
    description: `Impact Advisory perspectives on ${c.label.toLowerCase()} for CEOs, boards and executive teams in the GCC.`,
    path: `/insights/category/${c.slug}`,
    noindex: getInsightsByCategory(c.slug).length === 0,
  });
}

export default async function CategoryPage({ params }: PageProps<"/insights/category/[category]">) {
  const { category } = await params;
  const c = categories.find((x) => x.slug === category);
  if (!c) notFound();
  const list = getInsightsByCategory(c.slug);
  return (
    <>
      <PageHero breadcrumbs={[{ label: "Insights", href: "/insights" }, { label: c.label, href: `/insights/category/${c.slug}` }]} eyebrow="Insights" title={c.label} />
      <section>
        <Container className="py-20 sm:py-24">
          <nav aria-label="Insight categories" className="mb-14">
            <ul className="flex flex-wrap gap-x-6 gap-y-3 text-[15px]">
              {categories.map((x) => (
                <li key={x.slug}>
                  <Link href={`/insights/category/${x.slug}`} aria-current={x.slug === c.slug ? "page" : undefined} className="text-signal underline-offset-4 hover:underline aria-[current=page]:font-semibold aria-[current=page]:text-navy">
                    {x.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {list.length ? (
            <div className="flex flex-wrap gap-x-8 gap-y-14">{list.map((i) => <InsightCard key={i.slug} insight={i} headingLevel="h2" />)}</div>
          ) : (
            <div className="max-w-[620px]">
              <p className="text-lg text-ink-soft">New perspectives on {c.label.toLowerCase()} are in preparation.</p>
              <div className="mt-6"><TextLink href="/insights">Browse all insights</TextLink></div>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
