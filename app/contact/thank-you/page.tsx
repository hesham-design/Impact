import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/content/site";
import { Container, ButtonLink, TextLink } from "@/components/ui";

export const metadata: Metadata = pageMetadata({ title: "Thank you", description: "Your enquiry has been received.", path: "/contact/thank-you", noindex: true });

export default function ThankYouPage() {
  return (
    <section className="on-dark bg-navy text-white">
      <Container className="py-28 sm:py-36">
        <h1 className="max-w-[820px] font-serif text-[clamp(2.5rem,5.5vw,4.25rem)] leading-[1.06]">Thank you. Your enquiry has been received.</h1>
        <p className="mt-8 max-w-[640px] text-lg text-on-navy sm:text-xl">A senior advisor will review it and reply personally, usually {site.responseTime}.</p>
        <div className="mt-12 flex flex-wrap items-center gap-8">
          <ButtonLink href="/insights" variant="inverse">Read our latest insights</ButtonLink>
          <TextLink href="/" className="text-white">Return to the homepage</TextLink>
        </div>
      </Container>
    </section>
  );
}
