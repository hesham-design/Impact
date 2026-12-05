import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/legal-page";
import { site } from "@/content/site";

export const metadata: Metadata = pageMetadata({ title: "Privacy Policy", description: `How ${site.name} collects and uses personal data.`, path: "/privacy", noindex: true });

export default function Page() {
  return (
    <LegalPage title="Privacy Policy" path="/privacy">
      <p>Last updated: [date]</p>
      <h2>Who we are</h2>
      <p>{site.name} ([registered legal entity name and commercial registration number]), Manama, Kingdom of Bahrain, is the data controller for personal data collected through this website.</p>
      <h2>What we collect</h2>
      <ul>
        <li>Details you submit through the contact form: name, company, position, email address, enquiry topic and message.</li>
        <li>Technical information such as IP address, used for security and spam prevention.</li>
        <li>Analytics data, only where enabled and, for cookie-based analytics, only with your consent.</li>
      </ul>
      <h2>How we use it</h2>
      <p>To respond to your enquiry, to manage a potential or existing client relationship, to protect the website from misuse, and to understand how the website is used. [Confirm lawful bases.]</p>
      <h2>Sharing</h2>
      <p>We use service providers to host this website and deliver email ([hosting provider], [email provider]). [List processors and international transfer safeguards.]</p>
      <h2>Retention</h2>
      <p>[Retention periods for enquiries and client correspondence.]</p>
      <h2>Your rights</h2>
      <p>[Rights of access, correction, deletion and objection under applicable law, and how to exercise them.]</p>
      <h2>Contact</h2>
      <p>{site.contact.email ?? "[Privacy contact email address]"}</p>
    </LegalPage>
  );
}
