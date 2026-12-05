import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { services, getService } from "@/content/services";
import { models } from "@/content/models";
import { site } from "@/content/site";
import { pageMetadata, absoluteUrl } from "@/lib/seo";
import { PageHero } from "@/components/page-hero";
import { Container, ButtonLink, Eyebrow, TextLink } from "@/components/ui";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/expertise/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMetadata({ title: s.seo.title, description: s.seo.description, path: `/expertise/${s.slug}` });
}

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="font-serif text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15]">{children}</h2>;
}

export default async function ServicePage({ params }: PageProps<"/expertise/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const relevantModels = models.filter((m) => s.models.includes(m.id));
  const others = services.filter((o) => o.slug !== s.slug);

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Expertise", href: "/expertise" }, { label: s.title, href: `/expertise/${s.slug}` }]}
        eyebrow={s.title}
        title={s.headline}
        intro={s.intro}
      >
        <div className="mt-11"><ButtonLink href={`/contact?topic=${s.cta.topic}`} variant="inverse">{s.cta.label}</ButtonLink></div>
      </PageHero>

      <section>
        <Container className="flex flex-wrap gap-x-24 gap-y-10 py-24 sm:py-28">
          <div className="min-w-0 flex-[1_1_320px]">
            <Eyebrow>Challenges we address</Eyebrow>
            <H2>Situations where leaders call us.</H2>
          </div>
          <ul className="min-w-0 flex-[1.4_1_460px]">
            {s.challenges.map((c) => <li key={c} className="border-t border-rule py-5 text-lg text-ink-soft last:border-b">{c}</li>)}
          </ul>
        </Container>
      </section>

      {s.tracks ? (
        <section className="bg-mist">
          <Container className="py-24 sm:py-28">
            <Eyebrow>Who we work with</Eyebrow>
            <H2>Three ways we apply strengths.</H2>
            <div className="mt-14 flex flex-wrap gap-6">
              {s.tracks.map((t, i) => (
                <div key={t.title} id={t.title.toLowerCase().replace(/[^a-z]+/g, "-")} className="flex min-w-0 flex-[1_1_320px] scroll-mt-28 flex-col rounded-[2px] border border-rule bg-white p-9">
                  <span className="font-serif text-[22px] text-signal" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 font-serif text-[28px] leading-[1.2]">{t.title}</h3>
                  <p className="mt-2 text-sm font-semibold text-steel">{t.audience}</p>
                  <p className="mt-4 text-base text-ink-soft">{t.text}</p>
                  <ul className="mt-6 border-b border-rule">
                    {t.points.map((p) => (
                      <li key={p} className="border-t border-rule py-3 text-[15px]">{p}</li>
                    ))}
                  </ul>
                  <div className="mt-8"><TextLink href={`/contact?topic=${t.topic}`}>Discuss {t.title.toLowerCase()}</TextLink></div>
                </div>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <section className="on-dark bg-navy text-white">
        <Container className="py-24 sm:py-28">
          <Eyebrow tone="dark">Our approach</Eyebrow>
          <H2>From first diagnosis to lasting results.</H2>
          <ol className="mt-14 flex flex-wrap">
            {s.approach.map((a, i) => (
              <li key={a.title} className="min-w-0 flex-[1_1_240px] border-t border-accent/50 py-8 pe-7">
                <p className="text-[15px] font-semibold text-accent">
                  <span className="font-serif text-xl">{String(i + 1).padStart(2, "0")}</span>
                  <span className="ms-3">{a.title}</span>
                </p>
                <p className="mt-3 text-base text-on-navy">{a.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section>
        <Container className="py-24 sm:py-28">
          <Eyebrow>Core advisory offerings</Eyebrow>
          <H2>What we offer.</H2>
          <ul className="mt-14 grid gap-x-12 md:grid-cols-2">
            {s.offerings.map((o) => (
              <li key={o.title} className="border-t border-rule py-6">
                <h3 className="text-lg font-semibold">{o.title}</h3>
                <p className="mt-1.5 text-base text-steel">{o.text}</p>
              </li>
            ))}
          </ul>
          {s.callout ? (
            <aside className="mt-16 bg-mist p-9 sm:p-12">
              <h3 className="font-serif text-[28px] leading-[1.2]">{s.callout.title}</h3>
              <p className="mt-4 max-w-[760px] text-lg text-ink-soft">{s.callout.text}</p>
            </aside>
          ) : null}
        </Container>
      </section>

      <section className="bg-mist">
        <Container className="grid gap-16 py-24 sm:py-28 lg:grid-cols-2">
          <div>
            <Eyebrow>Typical deliverables</Eyebrow>
            <H2>What you receive.</H2>
            <ul className="mt-10">
              {s.deliverables.map((d) => (
                <li key={d} className="flex gap-4 border-t border-rule py-4 text-base text-ink-soft">
                  <svg className="mt-1.5 shrink-0 text-signal" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M2 7.5l3 3 7-7" /></svg>
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Eyebrow>Expected outcomes</Eyebrow>
            <H2>What changes.</H2>
            <ul className="mt-10">
              {s.outcomes.map((o) => <li key={o} className="border-t border-navy py-4 font-serif text-xl text-navy">{o}</li>)}
            </ul>
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-24 sm:py-28">
          <Eyebrow>How clients engage us</Eyebrow>
          <H2>Relevant engagement models.</H2>
          <div className="mt-12 flex flex-wrap gap-6">
            {relevantModels.map((m) => (
              <div key={m.id} className="flex min-w-0 flex-[1_1_300px] flex-col rounded-[2px] border border-rule p-8">
                <h3 className="font-serif text-2xl">{m.title}</h3>
                <p className="mt-3 text-base text-steel">{m.summary}</p>
                <div className="mt-6"><TextLink href={`/advisory-models#${m.id}`}>How it works<span className="sr-only">: {m.title}</span></TextLink></div>
              </div>
            ))}
          </div>
          {s.scopeNote ? <p className="mt-12 max-w-[760px] text-sm text-steel">{s.scopeNote}</p> : null}
        </Container>
      </section>

      <section className="border-t border-rule">
        <Container className="py-16">
          <h2 className="mb-6 text-sm font-semibold text-steel">Related expertise</h2>
          <ul className="flex flex-wrap gap-x-10 gap-y-4">
            {others.map((o) => <li key={o.slug}><TextLink href={`/expertise/${o.slug}`}>{o.title}</TextLink></li>)}
          </ul>
        </Container>
      </section>

      <CtaBand
        title="Discuss your situation with a senior advisor."
        text="Every first conversation is confidential and carries no obligation."
        label={s.cta.label}
        href={`/contact?topic=${s.cta.topic}`}
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.title,
          serviceType: s.title,
          description: s.seo.description,
          url: absoluteUrl(`/expertise/${s.slug}`),
          provider: { "@id": `${site.url}/#organization` },
          areaServed: site.markets.map((name) => ({ "@type": "Country", name })),
        }}
      />
    </>
  );
}
