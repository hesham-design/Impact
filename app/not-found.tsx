import { Container, ButtonLink, TextLink } from "@/components/ui";

export default function NotFound() {
  return (
    <section>
      <Container className="py-28 sm:py-36">
        <p className="text-[15px] font-semibold text-signal">Page not found</p>
        <h1 className="mt-4 max-w-[760px] font-serif text-[clamp(2.5rem,5vw,4rem)] leading-[1.08]">This page has moved or no longer exists.</h1>
        <p className="mt-6 max-w-[600px] text-lg text-ink-soft">Check the address, or continue from one of these pages.</p>
        <div className="mt-10 flex flex-wrap items-center gap-8">
          <ButtonLink href="/">Go to the homepage</ButtonLink>
          <TextLink href="/expertise">Our expertise</TextLink>
          <TextLink href="/contact">Contact us</TextLink>
        </div>
      </Container>
    </section>
  );
}
