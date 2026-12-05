import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { models, engagementSteps } from "@/content/models";
import { PageHero } from "@/components/page-hero";
import { Container, ButtonLink, SectionHeading } from "@/components/ui";
import { CtaBand } from "@/components/cta-band";

export const metadata: Metadata = pageMetadata({
  title: "Advisory Retainers & Fractional Executives",
  description:
    "Work with Impact Advisory through strategic advisory retainers, fractional Chief Strategy or Transformation Officer mandates, or project-based transformation.",
  path: "/advisory-models",
});

const faqs = [
  { q: "Where do you work?", a: "We are headquartered in Manama, Bahrain, with offices in Jeddah and Cairo, and work with clients across Saudi Arabia, the GCC and international markets. Engagements combine on-site and remote working as the work requires." },
  { q: "How do you handle confidentiality?", a: "Confidentiality is standard in every engagement, and we are happy to sign a non-disclosure agreement before detailed discussions. We do not publicise client relationships without explicit permission." },
  { q: "Can an engagement change model over time?", a: "Yes. A project often leads to a retainer or a fractional mandate, and a fractional role may transition to a permanent hire. We design each engagement so it can evolve with your needs." },
  { q: "How are fees structured?", a: "Retainers and fractional mandates are typically agreed as a monthly fee for a defined commitment. Projects are scoped with fees agreed in advance. We confirm fees in writing before any work begins." },
];

export default function AdvisoryModelsPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Advisory Models", href: "/advisory-models" }]}
        eyebrow="Advisory models"
        title="Engagements designed around how leaders actually need support."
        intro="Some challenges call for an ongoing senior counterpart. Others need an executive embedded in the team, or a defined programme with clear deliverables. We offer all three."
      />
      <section>
        <Container className="py-24 sm:py-28">
          <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Engagement model comparison">
            <table className="w-full min-w-[720px] border-collapse text-start">
              <caption className="sr-only">Comparison of the three engagement models</caption>
              <thead>
                <tr>
                  <th scope="col" className="w-[22%] border-b border-navy pb-4 text-start text-sm font-semibold text-steel">Model</th>
                  {models.map((m) => (
                    <th key={m.id} scope="col" className="border-b border-navy pb-4 pe-6 text-start font-serif text-xl font-normal">
                      <a href={`#${m.id}`} className="underline-offset-4 hover:underline">{m.title}</a>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="text-base">
                <tr>
                  <th scope="row" className="border-b border-rule py-4 text-start text-sm font-semibold text-steel">Horizon</th>
                  {models.map((m) => <td key={m.id} className="border-b border-rule py-4 pe-6">{m.horizon}</td>)}
                </tr>
                <tr>
                  <th scope="row" className="border-b border-rule py-4 text-start text-sm font-semibold text-steel">Involvement</th>
                  {models.map((m) => <td key={m.id} className="border-b border-rule py-4 pe-6">{m.involvement}</td>)}
                </tr>
                <tr>
                  <th scope="row" className="border-b border-rule py-4 text-start text-sm font-semibold text-steel">Best for</th>
                  {models.map((m) => <td key={m.id} className="border-b border-rule py-4 pe-6 text-steel">{m.suitedTo[0]}</td>)}
                </tr>
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {models.map((m, i) => (
        <section key={m.id} id={m.id} className={`scroll-mt-28 ${i % 2 === 0 ? "bg-mist" : ""}`}>
          <Container className="grid gap-12 py-24 sm:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
            <div>
              <h2 className="font-serif text-[clamp(2rem,3.5vw,2.75rem)] leading-[1.12]">{m.title}</h2>
              <p className="mt-5 text-lg text-ink-soft">{m.summary}</p>
              <div className="mt-9"><ButtonLink href={`/contact?topic=${m.cta.topic}`}>{m.cta.label}</ButtonLink></div>
            </div>
            <div className="grid gap-10 sm:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold text-steel">Suited to</h3>
                <ul className="mt-3">{m.suitedTo.map((x) => <li key={x} className="border-t border-rule py-4 text-base">{x}</li>)}</ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-steel">How it works</h3>
                <ul className="mt-3">{m.howItWorks.map((x) => <li key={x} className="border-t border-rule py-4 text-base">{x}</li>)}</ul>
              </div>
            </div>
          </Container>
        </section>
      ))}

      <section className="on-dark bg-navy text-white">
        <Container className="py-24 sm:py-28">
          <SectionHeading tone="dark" eyebrow="How engagements start" title="A straightforward path from first conversation to delivery." />
          <ol className="mt-14 flex flex-wrap">
            {engagementSteps.map((s, i) => (
              <li key={s.title} className="min-w-0 flex-[1_1_240px] border-t border-accent/50 py-8 pe-7">
                <p className="text-[15px] font-semibold text-accent">
                  <span className="font-serif text-xl">{String(i + 1).padStart(2, "0")}</span>
                  <span className="ms-3">{s.title}</span>
                </p>
                <p className="mt-3 text-base text-on-navy">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section>
        <Container className="py-24 sm:py-28">
          <SectionHeading eyebrow="Questions" title="Common questions." />
          <div className="mt-12 max-w-[860px]">
            {faqs.map((f) => (
              <details key={f.q} className="group border-t border-rule py-2 last:border-b">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <svg className="shrink-0 transition-transform group-open:rotate-45" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M9 2v14M2 9h14" /></svg>
                </summary>
                <p className="pb-6 pe-10 text-base text-steel">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
