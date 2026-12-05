import Link from "next/link";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { Container } from "./ui";
import { Logo } from "./logo";
import { CookieSettingsButton } from "./cookie-consent";

export function SiteFooter() {
  const { contact } = site;
  const linkCls = "text-on-navy-muted underline-offset-4 hover:text-white hover:underline";
  return (
    <footer className="on-dark bg-midnight text-on-navy-muted">
      <Container className="pb-10 pt-20">
        <div className="flex flex-wrap justify-between gap-12">
          <div className="min-w-0 flex-[1_1_280px]">
            <Logo tone="white" size="lg" />
            <p className="mt-6 font-serif text-[22px] text-white">{site.tagline}</p>
            <p className="mt-2 max-w-[320px] text-[15px]">{site.philosophy}</p>
          </div>
          <div className="min-w-0 flex-[1_1_200px] text-[15px]">
            <h2 className="mb-4 text-sm font-semibold text-white">Expertise</h2>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s.slug}><Link className={linkCls} href={`/expertise/${s.slug}`}>{s.title}</Link></li>
              ))}
            </ul>
          </div>
          <div className="min-w-0 flex-[1_1_160px] text-[15px]">
            <h2 className="mb-4 text-sm font-semibold text-white">Firm</h2>
            <ul className="space-y-2.5">
              <li><Link className={linkCls} href="/about">About Impact</Link></li>
              <li><Link className={linkCls} href="/about/leadership">Founder &amp; Leadership</Link></li>
              <li><Link className={linkCls} href="/advisory-models">Advisory Models</Link></li>
              <li><Link className={linkCls} href="/insights">Insights</Link></li>
              <li><Link className={linkCls} href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div className="min-w-0 flex-[1_1_220px] text-[15px]">
            <h2 className="mb-4 text-sm font-semibold text-white">Offices</h2>
            <ul className="space-y-2.5">
              {site.offices.map((o) => (
                <li key={o.city}>
                  {o.city}, {o.country}
                  {o.headquarters ? <span className="ms-2 text-[13px]">(HQ)</span> : null}
                </li>
              ))}
            </ul>
            <div className="mt-5 space-y-2.5">
              {contact.email ? <p><a className={linkCls} href={`mailto:${contact.email}`}>{contact.email}</a></p> : null}
              {contact.phone ? <p><a className={linkCls} href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a></p> : null}
              {contact.linkedin ? (
                <p><a className={linkCls} href={contact.linkedin} rel="noopener noreferrer" target="_blank">LinkedIn<span className="sr-only"> (opens in a new tab)</span></a></p>
              ) : null}
            </div>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap justify-between gap-4 border-t border-on-navy-muted/25 pt-6 text-[13px]">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><Link className={linkCls} href="/privacy">Privacy Policy</Link></li>
            <li><Link className={linkCls} href="/terms">Terms of Use</Link></li>
            <li><Link className={linkCls} href="/cookies">Cookie Policy</Link></li>
            <CookieSettingsButton className={linkCls} />
          </ul>
        </div>
      </Container>
    </footer>
  );
}
