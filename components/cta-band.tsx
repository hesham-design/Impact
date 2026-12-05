import { Container, ButtonLink } from "./ui";
import { site } from "@/content/site";

export function CtaBand({
  title = "Your next strategic move starts with a conversation.",
  text = "A confidential, no-obligation discussion with a senior advisor about the challenge in front of you.",
  label = "Speak With Impact",
  href = "/contact",
}: {
  title?: string;
  text?: string;
  label?: string;
  href?: string;
}) {
  return (
    <section className="on-dark bg-navy text-white">
      <Container className="flex flex-wrap items-end justify-between gap-12 py-24 sm:py-32">
        <div className="min-w-0 flex-[999_1_560px]">
          <h2 className="font-serif text-[clamp(2.25rem,5vw,4rem)] leading-[1.08] tracking-[-0.01em]">{title}</h2>
          <p className="mt-7 max-w-[600px] text-lg text-on-navy">{text}</p>
        </div>
        <div className="flex flex-[1_1_280px] flex-col gap-4">
          <ButtonLink href={href} variant="inverse" className="min-h-14 w-full">{label}</ButtonLink>
          {site.contact.email ? (
            <p className="text-center text-sm text-on-navy-muted">
              Or write to{" "}
              <a className="text-white underline underline-offset-4" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
            </p>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
