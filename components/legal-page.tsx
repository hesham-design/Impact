import type { ReactNode } from "react";
import { PageHero } from "./page-hero";
import { Container } from "./ui";

export function LegalPage({ title, path, children }: { title: string; path: string; children: ReactNode }) {
  return (
    <>
      <PageHero breadcrumbs={[{ label: title, href: path }]} title={title} />
      <section>
        <Container className="py-20 sm:py-24">
          <p role="note" className="mb-12 max-w-[72ch] border border-[#B54708] bg-[#FFFAEB] p-5 text-[15px] text-[#7A2E0E]">
            <strong>Draft for legal review.</strong> This page is a structural placeholder and must be reviewed by a qualified
            lawyer before launch, with reference to applicable law including Bahrain’s Personal Data Protection Law (Law No. 30
            of 2018), Saudi Arabia’s Personal Data Protection Law and Egypt’s Personal Data Protection Law (Law No. 151 of 2020).
          </p>
          <div className="legal-body">{children}</div>
        </Container>
      </section>
    </>
  );
}
