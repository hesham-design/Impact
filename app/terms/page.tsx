import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/legal-page";
import { site } from "@/content/site";

export const metadata: Metadata = pageMetadata({ title: "Terms of Use", description: `Terms governing use of the ${site.name} website.`, path: "/terms", noindex: true });

export default function Page() {
  return (
    <LegalPage title="Terms of Use" path="/terms">
      <p>Last updated: [date]</p>
      <h2>About these terms</h2>
      <p>These terms govern your use of this website, operated by {site.name} ([registered legal entity name]).</p>
      <h2>No professional advice</h2>
      <p>Content on this website, including insights, is provided for general information only. It does not constitute professional, legal, financial or investment advice, and no advisory relationship is created by using the website or submitting an enquiry.</p>
      <h2>Intellectual property</h2>
      <p>All content, trademarks and logos on this website belong to {site.name} unless stated otherwise. [Permitted use.]</p>
      <h2>Liability</h2>
      <p>[Limitation of liability, subject to legal review.]</p>
      <h2>Governing law</h2>
      <p>[Governing law and jurisdiction, for example the laws of the Kingdom of Bahrain.]</p>
    </LegalPage>
  );
}
