import type { Metadata } from "next";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { models } from "@/content/models";
import { getInsights } from "@/lib/insights";
import { pageMetadata } from "@/lib/seo";
import { Container, ButtonLink, SectionHeading, TextLink } from "@/components/ui";
import { ServiceCard, InsightCard } from "@/components/cards";
import { CtaBand } from "@/components/cta-band";

export const metadata: Metadata = {
  ...pageMetadata({
    title: `${site.name} | Strategy. Execution. Impact.`,
    description: "Strategic management advisory for boards, CEOs, investors and executive teams in Bahrain, Saudi Arabia and the GCC. We advise and execute.",
    path: "/",
  }),
  title: { absolute: `${site.name} | Strategy. Execution. Impact.` },
};

const modelSteps = [
  { n: "01", title: "Strategy", text: "Clear choices and priorities leadership owns." },
  { n: "02", title: "Execution", text: "Governance, discipline and capability to deliver." },
  { n: "03", title: "Impact", text: "Measurable results, sustained over time." },
];

const differentiators = [
  { title: "Senior people, directly engaged", text: "The advisors you meet are the advisors who do the work. There is no handover to junior teams." },
  { title: "Grounded in operating reality", text: "Recommendations shaped by senior operating and P&L experience, not by theory." },
  { title: "Built for execution", text: "Every engagement is defined by outcomes, milestones and accountability, not by the volume of slides." },
  { title: "Tailored and confidential", text: "Each partnership is designed around your context and handled with the discretion boards expect." },
];

const process = [
  { title: "Diagnose", text: "Establish the facts, the constraints and the real performance gaps." },
  { title: "Decide", text: "Make clear strategic choices and set priorities that leadership will own." },
  { title: "Deliver", text: "Mobilise governance, PMO and a performance rhythm that drives execution." },
  { title: "Sustain", text: "Build the capabilities and accountability that hold results in place." },
];

export default function HomePage() {
  const insights = getInsights().slice(0, 3);
  return (
    <>
      <section className="on-dark bg-navy text-white">
        <Container className="flex flex-wrap items-center gap-16 pb-28 pt-20 sm:pt-28 lg:gap-20 lg:pb-32">
          <div className="min-w-0 flex-[999_1_560px]">
            <p className="mb-7 font-serif text-2xl text-accent">{site.tagline}</p>
            <h1 className="font-serif text-[clamp(3rem,7vw,5.75rem)] leading-[1.02] tracking-[-0.02em]">
              Strategy. Execution. <span className="text-accent">Impact.</span>
            </h1>
            <p className="mt-8 max-w-[620px] text-lg leading-relaxed text-on-navy sm:text-xl">
              Impact Advisory works alongside boards, CEOs, investors and executive teams to unlock performance,
              accelerate transformation and deliver sustainable business results.
            </p>
            <div className="mt-11 flex flex-wrap gap-4">
              <ButtonLink href="/contact?topic=strategic-conversation" variant="inverse">Schedule a Strategic Conversation</ButtonLink>
              <ButtonLink href="/expertise" variant="outline-light" arrow>Explore Our Expertise</ButtonLink>
            </div>
            <p className="mt-10 text-sm text-on-navy-muted">
              Offices in Manama, Jeddah and Cairo. Advising across Saudi Arabia, the GCC and international markets.
            </p>
          </div>
          <div className="min-w-0 flex-[1_1_340px] border border-accent/35 p-8 sm:p-9">
            <p className="mb-6 text-[15px] font-semibold text-accent">The Impact model</p>
            <ol className="border-b border-accent/35">
              {modelSteps.map((s) => (
                <li key={s.n} className="flex gap-5 border-t border-accent/35 py-5">
                  <span className="font-serif text-[22px] text-accent" aria-hidden="true">{s.n}</span>
                  <div>
                    <p className="text-lg font-semibold">{s.title}</p>
                    <p className="mt-1 text-[15px] text-on-navy-muted">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section>
        <Container className="flex flex-wrap gap-x-24 gap-y-14 py-24 sm:py-32">
          <div className="min-w-0 flex-[1_1_360px]">
            <SectionHeading eyebrow="Who we are" title="A boutique advisory firm built on senior judgment and hands-on execution." />
          </div>
          <div className="min-w-0 flex-[1.2_1_440px] text-lg text-ink-soft">
            <p>
              Impact partners with business owners, boards, CEOs and investors to translate strategic ambition into
              measurable performance. We do not stop at the strategy document. We help organisations execute it, build the
              capabilities required to deliver it, and sustain the results.
            </p>
            <p className="mt-6">
              Clients work directly with senior advisors who bring executive operating experience and commercial judgment,
              not large teams applying generic methodologies.
            </p>
            <div className="mt-8"><TextLink href="/about">About Impact</TextLink></div>
          </div>
        </Container>
      </section>

      <section className="bg-mist">
        <Container className="py-24 sm:py-32">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Our expertise" title="Five areas where leadership decisions carry the most weight." />
            <TextLink href="/expertise">All expertise</TextLink>
          </div>
          <div className="flex flex-wrap gap-6">
            {services.map((s) => <ServiceCard key={s.slug} service={s} />)}
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-24 sm:py-32">
          <SectionHeading eyebrow="Why Impact" title="Advice that holds up in the boardroom and on the operating floor." />
          <ul className="mt-16 flex flex-wrap gap-10">
            {differentiators.map((d) => (
              <li key={d.title} className="min-w-0 flex-[1_1_240px] border-t border-navy pt-6">
                <h3 className="font-serif text-[22px] leading-[1.3]">{d.title}</h3>
                <p className="mt-3 text-base text-steel">{d.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="on-dark bg-navy text-white">
        <Container className="py-24 sm:py-28">
          <div className="mb-14 flex flex-wrap justify-between gap-6">
            <SectionHeading tone="dark" eyebrow="How we work" title="From ambition to measurable results." />
            <p className="max-w-[420px] self-end text-base text-on-navy-muted">
              A disciplined path we adapt to each client, whether the mandate is a strategy refresh, a transformation or an
              ongoing advisory partnership.
            </p>
          </div>
          <ol className="flex flex-wrap">
            {process.map((p, i) => (
              <li key={p.title} className="min-w-0 flex-[1_1_240px] border-t border-accent/50 py-8 pe-7">
                <p className="text-[15px] font-semibold text-accent">
                  <span className="font-serif text-xl">{String(i + 1).padStart(2, "0")}</span>
                  <span className="ms-3">{p.title}</span>
                </p>
                <p className="mt-3 text-base text-on-navy">{p.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section>
        <Container className="py-24 sm:py-32">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Engagement models" title="Three ways to work with Impact." />
            <TextLink href="/advisory-models">Compare advisory models</TextLink>
          </div>
          <div className="flex flex-wrap gap-6">
            {models.map((m) => (
              <div key={m.id} className="flex min-w-0 flex-[1_1_320px] flex-col rounded-[2px] border border-rule p-9 sm:p-10">
                <h3 className="font-serif text-[28px] leading-[1.2]">{m.title}</h3>
                <p className="mt-4 text-base text-steel">{m.summary}</p>
                <dl className="mt-7 border-b border-rule text-sm">
                  <div className="flex justify-between gap-4 border-t border-rule py-3">
                    <dt className="text-steel">Horizon</dt>
                    <dd className="font-semibold">{m.horizon}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-t border-rule py-3">
                    <dt className="text-steel">Involvement</dt>
                    <dd className="text-end font-semibold">{m.involvement}</dd>
                  </div>
                </dl>
                <div className="mt-8"><TextLink href={`/contact?topic=${m.cta.topic}`}>{m.cta.label}</TextLink></div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {insights.length ? (
        <section className="bg-mist">
          <Container className="py-24 sm:py-32">
            <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
              <SectionHeading eyebrow="Our perspective" title="Thinking for leaders who have to deliver." />
              <TextLink href="/insights">All insights</TextLink>
            </div>
            <div className="flex flex-wrap gap-x-8 gap-y-14">
              {insights.map((i) => <InsightCard key={i.slug} insight={i} />)}
            </div>
          </Container>
        </section>
      ) : null}

      <CtaBand />
    </>
  );
}
