"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useState } from "react";

/**
 * Consent is only requested when a cookie-setting analytics tool (GA4) is configured.
 * Plausible is cookieless and loads without a banner. No analytics loads by default.
 */
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const PLAUSIBLE = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
const KEY = "impact-consent-v1";
type Choice = "granted" | "denied" | null;

function read(): Choice {
  try {
    const v = localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function CookieSettingsButton({ className = "" }: { className?: string }) {
  if (!GA_ID) return null;
  return (
    <li>
      <button type="button" className={className} onClick={() => window.dispatchEvent(new Event("impact:open-consent"))}>
        Cookie Settings
      </button>
    </li>
  );
}

export function ConsentAndAnalytics() {
  const [choice, setChoice] = useState<Choice>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!GA_ID) return;
    const c = read();
    setChoice(c);
    setShow(c === null);
    const open = () => setShow(true);
    window.addEventListener("impact:open-consent", open);
    return () => window.removeEventListener("impact:open-consent", open);
  }, []);

  const decide = (c: "granted" | "denied") => {
    try {
      localStorage.setItem(KEY, c);
    } catch {}
    const wasGranted = choice === "granted";
    setChoice(c);
    setShow(false);
    if (c === "denied" && wasGranted) window.location.reload();
  };

  return (
    <>
      {PLAUSIBLE ? <Script defer data-domain={PLAUSIBLE} src="https://plausible.io/js/script.js" strategy="afterInteractive" /> : null}
      {GA_ID && choice === "granted" ? (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`}
          </Script>
        </>
      ) : null}
      {GA_ID && show ? (
        <div role="dialog" aria-modal="false" aria-labelledby="consent-title" className="fixed inset-x-0 bottom-0 z-50 border-t border-rule bg-white shadow-[0_-8px_24px_rgba(11,31,58,0.08)]">
          <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-5 px-5 py-5 sm:px-8">
            <div className="max-w-[720px] text-[15px] text-ink-soft">
              <h2 id="consent-title" className="font-semibold text-navy">Analytics cookies</h2>
              <p className="mt-1">
                With your permission we use analytics cookies to understand how the site is used. Essential functions work
                without them. <Link className="text-signal underline" href="/cookies">Cookie Policy</Link>
              </p>
            </div>
            <div className="flex gap-3">
              <button type="button" onClick={() => decide("denied")} className="min-h-11 rounded-[2px] border border-navy px-5 font-semibold text-navy">Decline</button>
              <button type="button" onClick={() => decide("granted")} className="min-h-11 rounded-[2px] bg-navy px-5 font-semibold text-white">Accept</button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
