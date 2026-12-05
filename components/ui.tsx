import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1240px] px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return <p className={`mb-5 text-[15px] font-semibold ${tone === "dark" ? "text-accent" : "text-signal"}`}>{children}</p>;
}

export function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      className={`shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 rtl:-scale-x-100 ${className}`}
    >
      <path d="M2 8h11M9 4l4 4-4 4" />
    </svg>
  );
}

type Variant = "primary" | "inverse" | "outline" | "outline-light";

const variants: Record<Variant, string> = {
  primary: "bg-navy text-white hover:bg-midnight",
  inverse: "bg-white text-navy hover:bg-mist",
  outline: "border border-navy text-navy hover:bg-navy hover:text-white",
  "outline-light": "border border-white/45 text-white hover:border-white hover:bg-white/10",
};

export function ButtonLink({
  variant = "primary",
  className = "",
  children,
  arrow,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant; arrow?: boolean }) {
  return (
    <Link
      {...props}
      className={`group inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-[2px] px-7 text-base font-semibold transition-colors duration-200 ${variants[variant]} ${className}`}
    >
      {children}
      {arrow ? <ArrowIcon /> : null}
    </Link>
  );
}

export function TextLink({ className = "", children, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      {...props}
      className={`group inline-flex items-center gap-2 font-semibold text-signal underline-offset-4 hover:underline ${className}`}
    >
      {children}
      <ArrowIcon />
    </Link>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = "light",
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  tone?: "light" | "dark";
  as?: "h1" | "h2";
}) {
  return (
    <div className="max-w-[720px]">
      {eyebrow ? <Eyebrow tone={tone}>{eyebrow}</Eyebrow> : null}
      <Tag className="font-serif text-[clamp(2rem,4vw,3rem)] leading-[1.15] tracking-[-0.01em]">{title}</Tag>
      {intro ? <p className={`mt-6 text-lg ${tone === "dark" ? "text-on-navy" : "text-ink-soft"}`}>{intro}</p> : null}
    </div>
  );
}
