import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/content/site";
import { PageHero } from "@/components/page-hero";
import { Container } from "@/components/ui";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = pageMetadata({
  title: "Contact: Book a Strategic Conversation",
  description:
    "Contact Impact Advisory in Manama, Jeddah or Cairo to arrange a confidential conversation about strategy, board advisory, transformation, fractional leadership or GCC market entry.",
  path: "/contact",
});

export default async function ContactPage({ searchParams }: PageProps<"/contact">) {
  const { topic } = await searchParams;
  const { contact } = site;
  const link = "text-signal underline underline-offset-4";

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Contact", href: "/contact" }]}
        eyebrow="Contact"
        title="Start with a confidential conversation."
        intro={`Tell us a little about your situation. A senior advisor will reply personally, usually ${site.responseTime}.`}
      />
      <section>
        <Container className="grid gap-16 py-20 sm:py-24 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-24">
          <div>
            <h2 className="mb-10 font-serif text-[clamp(1.75rem,3vw,2.25rem)]">Send an enquiry</h2>
            <ContactForm defaultTopic={typeof topic === "string" ? topic : undefined} />
          </div>
          <aside className="flex flex-col gap-10 lg:border-s lg:border-rule lg:ps-12">
            {contact.email ? (
              <div>
                <h2 className="text-sm font-semibold text-steel">Email</h2>
                <p className="mt-2 text-lg"><a className={link} href={`mailto:${contact.email}`}>{contact.email}</a></p>
                {contact.phone ? <p className="mt-2"><a className={link} href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a></p> : null}
              </div>
            ) : null}
            {site.bookingUrl ? (
              <div>
                <h2 className="text-sm font-semibold text-steel">Prefer to book directly?</h2>
                <p className="mt-2 text-base text-ink-soft">Choose a time for an initial call.</p>
                <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-[52px] items-center rounded-[2px] border border-navy px-6 font-semibold text-navy hover:bg-navy hover:text-white">
                  Book a meeting<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            ) : null}
            <div>
              <h2 className="text-sm font-semibold text-steel">Offices</h2>
              <ul className="mt-2 space-y-3">
                {site.offices.map((o) => (
                  <li key={o.city}>
                    <p className="font-serif text-xl text-navy">{o.city}</p>
                    <p className="text-base text-steel">{o.country}{o.headquarters ? ", headquarters" : ""}</p>
                  </li>
                ))}
              </ul>
            </div>
            {contact.linkedin ? (
              <div>
                <h2 className="text-sm font-semibold text-steel">Follow</h2>
                <p className="mt-2"><a className={link} href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn<span className="sr-only"> (opens in a new tab)</span></a></p>
              </div>
            ) : null}
            <div className="bg-mist p-7">
              <h2 className="font-serif text-xl">Our commitment</h2>
              <p className="mt-2 text-[15px] text-ink-soft">Your enquiry is confidential. We use your details only to respond to you, and never share them for marketing.</p>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
