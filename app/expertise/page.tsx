import type { Metadata } from "next";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/page-hero";
import { Container } from "@/components/ui";
import { ServiceCard } from "@/components/cards";
import { CtaBand } from "@/components/cta-band";

export const metadata: Metadata = pageMetadata({
  title: "Strategy & Transformation Expertise",
  description:
    "Strategy and execution, CEO and board advisory, business transformation, Saudi and GCC market entry, and leadership and culture advisory from Impact Advisory.",
  path: "/expertise",
});

export default function ExpertisePage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Expertise", href: "/expertise" }]}
        eyebrow="Our expertise"
        title="Senior advisory where strategy, organisation and leadership meet."
        intro="Each area of expertise is delivered by senior advisors and connected to the others. A strategy is only as good as the organisation, governance and leadership that carry it out."
      />
      <section className="bg-mist">
        <Container className="py-20 sm:py-28">
          <div className="flex flex-wrap gap-6">
            {services.map((s) => <ServiceCard key={s.slug} service={s} headingLevel="h2" />)}
          </div>
        </Container>
      </section>
      <CtaBand
        title="Not sure where to start?"
        text="Describe the challenge and we will suggest the right approach, whether or not it is a fit for us."
        label="Schedule a Strategic Conversation"
        href="/contact?topic=strategic-conversation"
      />
    </>
  );
}
