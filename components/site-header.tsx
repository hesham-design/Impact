"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { mainNav } from "@/content/site";
import { Logo } from "./logo";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div className="mx-auto flex w-full max-w-[1240px] items-center justify-between gap-8 px-5 py-4 sm:px-8">
        <Link href="/" aria-label="Impact Advisory, home" className="rounded-[2px]">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {mainNav.slice(1).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
              className="text-[15px] font-medium text-navy underline-offset-[6px] hover:underline aria-[current=page]:underline"
            >
              {item.label}
            </Link>
          ))}
          <Link href="/contact" className="inline-flex min-h-11 items-center rounded-[2px] bg-navy px-5 text-[15px] font-semibold text-white transition-colors hover:bg-midnight">
            Let’s Talk
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] text-navy lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M3 7h18M3 12h18M3 17h18" />}
          </svg>
        </button>
      </div>

      <nav id="mobile-nav" aria-label="Main mobile" hidden={!open} className="border-t border-rule bg-white lg:hidden">
        <ul className="mx-auto flex max-w-[1240px] flex-col px-5 py-4 sm:px-8">
          {mainNav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(pathname, item.href) ? "page" : undefined}
                className="flex min-h-12 items-center border-b border-rule text-lg text-navy aria-[current=page]:font-semibold"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="pt-5">
            <Link href="/contact" className="flex min-h-[52px] items-center justify-center rounded-[2px] bg-navy font-semibold text-white">Let’s Talk</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
