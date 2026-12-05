import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/content/site";
import { founder } from "@/content/founder";
import { PageHero } from "@/components/page-hero";
import { Container, Eyebrow, SectionHeading, TextLink } from "@/components/ui";
import { CtaBand } from "@/components/cta-band";

export const metadata: Metadata = pageMetadata({
  title: "About Us: Executive-Led Advisory",
  description:
    "Why Impact Advisory exists, how we work and what we stand for: executive-led advisory focused on execution, measurable outcomes and confidential partnerships in the GCC.",
  path: "/about",
});

const principles = [
  { title: "Strategy must lead to execution", text: "A strategy is only valuable when it changes decisions, resource allocation and behaviour. We judge our work by what gets delivered, not by the quality of the document." },
  { title: "Senior people do the work", text: "Our clients work directly with experienced advisors from the first conversation to the final review. We keep teams small and senior by design." },
  { title: "Commercial judgment over methodology", text: "Frameworks are useful tools, but every organisation is different. We bring operating experience and adapt our approach to your context, constraints and ambitions." },
  { title: "Measurable outcomes", text: "Each engagement starts with a shared definition of success and is governed against it. If something is not working, we say so early." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "About", href: "/about" }]}
        eyebrow="About Impact"
        title="We exist to close the gap between strategy and results."
        intro="Impact Advisory is a boutique strategic management advisory firm headquartered in Manama, Bahrain, with offices in Jeddah and Cairo. We partner with business owners, boards, CEOs, investors and executive teams across Saudi Arabia, the GCC and international markets."
      />

      <section>
        <Container className="flex flex-wrap gap-x-24 gap-y-12 py-24 sm:py-28">
          <div className="min-w-0 flex-[1_1_340px]">
            <SectionHeading eyebrow="Why we exist" title="Too many good strategies never deliver." />
          </div>
          <div className="min-w-0 flex-[1.3_1_460px] space-y-6 text-lg text-ink-soft">
            <p>
              Organisations invest significant time and money in strategy. Yet many leaders find that, a year later, the
              results have not followed. The plan was sound; the organisation simply lacked the governance, capability and
              management rhythm to carry it through.
            </p>
            <p>
              Impact was founded to address that gap. We help leaders make clear strategic choices, then stay alongside them
              to build the execution system, organisation and leadership needed to deliver those choices and sustain the
              results.
            </p>
            <p className="font-serif text-2xl text-navy">{site.philosophy}</p>
          </div>
        </Container>
      </section>

      <section className="bg-mist">
        <Container className="py-24 sm:py-28">
          <SectionHeading eyebrow="Our philosophy" title="What guides our work." />
          <ul className="mt-14 grid gap-x-12 md:grid-cols-2">
            {principles.map((p) => (
              <li key={p.title} className="border-t border-navy py-8">
                <h3 className="font-serif text-2xl leading-[1.25]">{p.title}</h3>
                <p className="mt-3 text-base text-steel">{p.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section>
        <Container className="grid gap-16 py-24 sm:py-28 lg:grid-cols-2">
          <div>
            <Eyebrow>An executive-led model</Eyebrow>
            <h2 className="font-serif text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15]">Advisors who have carried the accountability themselves.</h2>
            <p className="mt-6 text-lg text-ink-soft">
              Our advisory model is built around senior executives who have led strategy, transformation and P&amp;L
              responsibility inside organisations. That experience shapes how we advise: practical, commercially grounded and
              realistic about what organisations can absorb.
            </p>
            <p className="mt-5 text-lg text-ink-soft">
              Depending on the need, we work as a trusted advisor to the CEO and board, as an embedded fractional executive,
              or as a project team with defined deliverables.
            </p>
            <div className="mt-8"><TextLink href="/advisory-models">Explore our advisory models</TextLink></div>
          </div>
          <div>
            <Eyebrow>Confidentiality and partnership</Eyebrow>
            <h2 className="font-serif text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15]">Discretion is part of the service.</h2>
            <p className="mt-6 text-lg text-ink-soft">
              Our clients share sensitive information about their strategy, performance, people and plans. We treat that
              trust with the utmost care. We do not publicise client relationships or engagement details without explicit
              permission, and we keep our client list deliberately private.
            </p>
            <p className="mt-5 text-lg text-ink-soft">
              We prefer long-term relationships to one-off projects, and we earn them by being candid, reliable and focused on
              our clients’ results.
            </p>
          </div>
        </Container>
      </section>

      <section className="border-t border-rule">
        <Container className="flex flex-wrap items-center justify-between gap-8 py-16">
          <div>
            <p className="text-sm font-semibold text-steel">Leadership</p>
            <p className="mt-2 font-serif text-3xl">{founder.name}, {founder.role}</p>
            <p className="mt-2 max-w-[640px] text-base text-steel">{founder.summary}</p>
          </div>
          <TextLink href="/about/leadership">Read the profile</TextLink>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
