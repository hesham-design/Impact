"use client";

import { useRouter } from "next/navigation";
import Script from "next/script";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { enquiryTopics } from "@/content/site";

type Errors = Partial<Record<string, string>>;
const TURNSTILE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

const fieldCls =
  "min-h-12 w-full rounded-[2px] border border-[#8796AA] bg-white px-4 text-base text-navy aria-[invalid=true]:border-[#B42318]";

function Field({ id, label, error, hint, children }: { id: string; label: string; error?: string; hint?: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-semibold text-navy">{label}</label>
      {hint ? <p id={`${id}-hint`} className="-mt-1 text-sm text-steel">{hint}</p> : null}
      {children}
      {error ? <p id={`${id}-error`} className="text-sm font-medium text-[#B42318]">{error}</p> : null}
    </div>
  );
}

export function ContactForm({ defaultTopic }: { defaultTopic?: string }) {
  const router = useRouter();
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [formError, setFormError] = useState("");
  const startedAt = useRef(Date.now());
  const summaryRef = useRef<HTMLDivElement>(null);

  const topic = enquiryTopics.some((t) => t.value === defaultTopic) ? defaultTopic : "strategic-conversation";

  function fail(message: string, fieldErrors: Errors = {}) {
    setErrors(fieldErrors);
    setFormError(message);
    setStatus("error");
    requestAnimationFrame(() => summaryRef.current?.focus());
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    const payload = { ...data, consent: data.consent === "on", startedAt: startedAt.current, turnstileToken: data["cf-turnstile-response"] };
    setStatus("sending");
    setFormError("");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const body = await res.json().catch(() => ({}));
      if (res.ok) {
        router.push("/contact/thank-you");
        return;
      }
      fail(body.error ?? "Your enquiry could not be sent. Check the highlighted fields and try again.", body.fieldErrors ?? {});
    } catch {
      fail("Your enquiry could not be sent because of a connection problem. Check your connection and try again.");
    }
  }

  const a = (name: string, hint = false) => ({
    id: name,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": [errors[name] ? `${name}-error` : "", hint ? `${name}-hint` : ""].filter(Boolean).join(" ") || undefined,
  });

  return (
    <form noValidate onSubmit={onSubmit} className="relative flex flex-col gap-6">
      {status === "error" && formError ? (
        <div ref={summaryRef} tabIndex={-1} role="alert" className="rounded-[2px] border border-[#B42318] bg-[#FEF3F2] p-4 text-[15px] text-[#7A271A]">
          {formError}
        </div>
      ) : null}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Full name" error={errors.name}>
          <input {...a("name")} type="text" autoComplete="name" required className={fieldCls} />
        </Field>
        <Field id="position" label="Position" error={errors.position}>
          <input {...a("position")} type="text" autoComplete="organization-title" required className={fieldCls} />
        </Field>
        <Field id="company" label="Company" error={errors.company}>
          <input {...a("company")} type="text" autoComplete="organization" required className={fieldCls} />
        </Field>
        <Field id="email" label="Business email" error={errors.email}>
          <input {...a("email")} type="email" autoComplete="email" required className={fieldCls} />
        </Field>
      </div>

      <Field id="topic" label="What would you like to discuss?" error={errors.topic}>
        <select {...a("topic")} defaultValue={topic} className={fieldCls}>
          {enquiryTopics.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
      </Field>

      <Field id="message" label="Your enquiry" hint="A few lines on the situation is enough. Please do not include confidential financial data." error={errors.message}>
        <textarea {...a("message", true)} rows={6} required className={`${fieldCls} py-3`} />
      </Field>

      {/* Honeypot: hidden from people and assistive technology, often filled by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-start gap-3">
          <input {...a("consent")} type="checkbox" required className="mt-1 h-5 w-5 shrink-0 accent-navy" />
          <label htmlFor="consent" className="text-[15px] text-ink-soft">
            I agree that Impact Advisory may use these details to respond to my enquiry, as described in the{" "}
            <a href="/privacy" className="text-signal underline underline-offset-2">Privacy Policy</a>.
          </label>
        </div>
        {errors.consent ? <p id="consent-error" className="text-sm font-medium text-[#B42318]">{errors.consent}</p> : null}
      </div>

      {TURNSTILE_KEY ? (
        <>
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />
          <div className="cf-turnstile" data-sitekey={TURNSTILE_KEY} data-theme="light" />
        </>
      ) : null}

      <div>
        <button type="submit" disabled={status === "sending"} className="inline-flex min-h-[52px] items-center justify-center rounded-[2px] bg-navy px-8 font-semibold text-white transition-colors hover:bg-midnight disabled:opacity-60">
          {status === "sending" ? "Sending…" : "Send enquiry"}
        </button>
        <p className="mt-4 text-sm text-steel">Every enquiry is read by a senior advisor and treated in confidence.</p>
      </div>
    </form>
  );
}
