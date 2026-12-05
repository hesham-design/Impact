import type { Metadata } from "next";
import Image from "next/image";
import { pageMetadata, absoluteUrl } from "@/lib/seo";
import { leaders } from "@/content/founder";
import { site } from "@/content/site";
import { PageHero } from "@/components/page-hero";
import { Container } from "@/components/ui";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";

export const metadata: Metadata = pageMetadata({
  title: "Founder & Leadership",
  description:
    "Meet Hesham Salama, Managing Partner of Impact Advisory: senior executive experience in corporate strategy, P&L leadership, business transformation and organisational excellence in the GCC.",
  path: "/about/leadership",
});

export default function LeadershipPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "About", href: "/about" }, { label: "Founder & Leadership", href: "/about/leadership" }]}
        eyebrow="Founder & Leadership"
        title="Led by executives who have carried the accountability."
      />
      {leaders.map((l) => (
        <section key={l.slug} id={l.slug} className="scroll-mt-28">
          <Container className="grid gap-14 py-24 sm:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
            <div>
              {l.photo ? (
                <Image src={l.photo} alt={`${l.name}, ${l.role}`} width={800} height={1000} className="aspect-[4/5] w-full rounded-[2px] object-cover" priority />
              ) : (
                <div className="flex aspect-[4/5] w-full items-end bg-navy p-8" aria-hidden="true">
                  <span className="font-serif text-[120px] leading-none text-accent/60">{l.name.charAt(0)}</span>
                </div>
              )}
              <div className="mt-10">
                <h2 className="text-sm font-semibold text-steel">Credentials</h2>
                <ul className="mt-3">
                  {l.credentials.map((c) => <li key={c} className="border-t border-rule py-3 text-base last:border-b">{c}</li>)}
                </ul>
              </div>
            </div>
            <div>
              <h2 className="font-serif text-[clamp(2.25rem,4vw,3.25rem)] leading-[1.1]">{l.name}</h2>
              <p className="mt-2 text-lg font-semibold text-signal">{l.role}, {site.name}</p>
              <div className="mt-9 space-y-6 text-lg text-ink-soft">
                {l.bio.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
              </div>
              <h3 className="mt-14 text-sm font-semibold text-steel">Experience</h3>
              <ul className="mt-3">
                {l.experience.map((e) => (
                  <li key={e.org} className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-t border-rule py-4 last:border-b">
                    <span className="font-semibold">{e.org}</span>
                    <span className="text-steel">{e.role}</span>
                  </li>
                ))}
              </ul>
              <h3 className="mt-12 text-sm font-semibold text-steel">Areas of expertise</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {l.expertise.map((x) => <li key={x} className="rounded-[2px] bg-mist px-3 py-1.5 text-[15px]">{x}</li>)}
              </ul>
              {l.linkedin ? (
                <p className="mt-10">
                  <a href={l.linkedin} target="_blank" rel="noopener noreferrer" className="font-semibold text-signal underline underline-offset-4">
                    {l.name} on LinkedIn<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </p>
              ) : null}
            </div>
          </Container>
          <JsonLd
            data={{
              "@context": "https://schema.org",
              "@type": "Person",
              name: l.name,
              jobTitle: l.role,
              worksFor: { "@id": `${site.url}/#organization` },
              url: absoluteUrl(`/about/leadership#${l.slug}`),
              knowsAbout: l.expertise,
              ...(l.linkedin ? { sameAs: [l.linkedin] } : {}),
            }}
          />
        </section>
      ))}
      <CtaBand title="Speak directly with a senior advisor." label="Schedule a Strategic Conversation" href="/contact?topic=strategic-conversation" />
    </>
  );
}
