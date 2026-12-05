import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/legal-page";
import { site } from "@/content/site";

export const metadata: Metadata = pageMetadata({ title: "Cookie Policy", description: `How ${site.name} uses cookies.`, path: "/cookies", noindex: true });

export default function Page() {
  return (
    <LegalPage title="Cookie Policy" path="/cookies">
      <p>Last updated: [date]</p>
      <h2>Our approach</h2>
      <p>This website does not set advertising cookies. Essential functions work without cookies. Your cookie choice is stored in your browser’s local storage.</p>
      <h2>Analytics</h2>
      <p>[If Plausible is used:] We use Plausible Analytics, which does not use cookies or collect personal data. [If Google Analytics is used:] With your consent, we use Google Analytics cookies (_ga, _ga_*) to understand how the site is used. You can change your choice at any time using “Cookie Settings” in the footer.</p>
      <h2>Security</h2>
      <p>[If Cloudflare Turnstile is enabled:] Our contact form uses Cloudflare Turnstile to prevent spam, which may process technical data about your browser.</p>
    </LegalPage>
  );
}
