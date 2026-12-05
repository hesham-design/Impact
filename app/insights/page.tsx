import type { Metadata } from "next";
import { getInsights } from "@/lib/insights";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/page-hero";
import { Container } from "@/components/ui";
import { InsightsBrowser } from "@/components/insights-browser";
import { CtaBand } from "@/components/cta-band";

export const metadata: Metadata = pageMetadata({
  title: "Insights on Strategy & Transformation",
  description:
    "Perspectives from Impact Advisory on strategy execution, CEO and board leadership, business transformation, GCC markets, organisational performance and culture.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Insights", href: "/insights" }]}
        eyebrow="Our perspective"
        title="Insights for leaders who have to deliver."
        intro="Practical perspectives on strategy execution, leadership and transformation, written from experience in GCC organisations."
      />
      <section>
        <Container className="py-20 sm:py-24"><InsightsBrowser insights={getInsights()} /></Container>
      </section>
      <CtaBand title="Want to discuss an idea in more depth?" />
    </>
  );
}
