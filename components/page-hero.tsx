import type { ReactNode } from "react";
import { Container, Eyebrow } from "./ui";
import { Breadcrumbs } from "./breadcrumbs";

export function PageHero({
  eyebrow,
  title,
  intro,
  breadcrumbs,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  breadcrumbs: { label: string; href: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="on-dark bg-navy text-white">
      <Container className="pb-20 pt-14 sm:pb-24 sm:pt-16">
        <Breadcrumbs items={breadcrumbs} />
        {eyebrow ? <Eyebrow tone="dark">{eyebrow}</Eyebrow> : null}
        <h1 className="max-w-[900px] font-serif text-[clamp(2.5rem,5.5vw,4.25rem)] leading-[1.06] tracking-[-0.015em]">{title}</h1>
        {intro ? <p className="mt-8 max-w-[680px] text-lg leading-relaxed text-on-navy sm:text-xl">{intro}</p> : null}
        {children}
      </Container>
    </section>
  );
}
