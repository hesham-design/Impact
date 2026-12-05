# Quality assurance report

**Build tested:** Next.js 16.4.6 production build (`next build` + `next start`), drafts off,
`NEXT_PUBLIC_SITE_URL=https://www.impactnow.io`.
**Environment:** local production server; Chromium 158 via Playwright for browser tests.
**Date:** 3 December 2026.
**Not yet tested:** the live hosted deployment, real email delivery, and real-device
testing. These are listed under "Outstanding" below.

## Summary

| Area | Method | Result |
|---|---|---|
| Build and types | `next build` (TypeScript strict) | Pass — 35 static pages, 0 type errors |
| Dependency security | `npm audit --omit=dev` | Pass — 0 vulnerabilities (after upgrade, see Issue 1) |
| Routes | HTTP check of every page, file and feed | Pass — 32/32 return 200; removed M&A page and unknown URLs return 404 |
| Accessibility | axe-core 4.14 (WCAG 2.0/2.1/2.2 A and AA + best practice), 14 page types × 1440px and 390px | Pass — **0 violations** (after fix, see Issue 2) |
| Mobile layout | Playwright at 390×844 on 14 page types | Pass — no horizontal scrolling; menu opens, closes and Escape works |
| Visual review | Full-page screenshots, desktop and mobile | Pass — matches the approved design |
| Contact form (browser) | Playwright: invalid submission, valid submission, topic pre-selection | Pass — after fix (Issue 3) |
| Contact API | 8 direct tests (see below) | Pass |
| SEO | Titles, descriptions, canonicals, H1s, OG images, robots, sitemap, structured data | Pass |
| Security headers | Response inspection | Pass — CSP, HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy; `X-Powered-By` removed |
| Performance (indicative) | Homepage load on local server | 27 requests, ~500 KB uncompressed, all pages pre-rendered; fonts self-hosted |

## Issues found and fixed during QA

| # | Issue | Severity | Fix |
|---|---|---|---|
| 1 | Next.js 16.4.2 affected by published advisories (cache disclosure, image SVG bypass, header exposure) | Moderate | Upgraded to 16.4.6; `npm audit` clean |
| 2 | Insight listing pages skipped from H1 to H3 | Moderate (a11y) | Article titles on listing pages now H2 |
| 3 | Cross-site protection compared origin only to the configured domain, which would have **blocked genuine enquiries** on the non-www domain, preview URLs or after a domain change | High | Replaced with a standard same-origin check against the request's own host; posts from other sites still return 403 |
| 4 | Missing-field errors were technical ("expected string, received undefined") | Low | All validation messages rewritten in plain language |
| 5 | Inner pages had no social-sharing image; 10 page titles exceeded ~60 characters | Low (SEO) | OG image on every page; all titles ≤ 60 characters |
| 6 | Email-unavailable message pointed to an email that was not shown | Low | Message now names Hesham@impactnow.me |
| 7 | Reading time rounded down (~600 words shown as "2 min") | Cosmetic | Now 200 words per minute, rounded up |

## Contact API tests

| Test | Expected | Result |
|---|---|---|
| Malformed body | 400 with clear message | Pass |
| Empty and invalid fields | 422 with one plain message per field | Pass |
| Honeypot filled | Silent success, nothing sent | Pass |
| Submitted in under 3 seconds | Silent success, nothing sent | Pass |
| Valid enquiry, email not configured | 503, message directs to Hesham@impactnow.me | Pass |
| Post from another website | 403 | Pass |
| 6 posts in quick succession from one connection | 6th returns 429 | Pass |
| Script injection in fields | Never reflected; emails HTML-escape all input | Pass |

## SEO check (production build)

Every indexable page has a unique title (32–60 characters), a unique meta description, a
canonical URL on `www.impactnow.io`, exactly one H1, and an Open Graph image. Legal pages and
the thank-you page are `noindex`. The sitemap lists 22 URLs. robots.txt disallows `/api/` and
the thank-you page.

Structured data: ProfessionalService (with all three office locations and the founder),
Service (each expertise page), Article (each insight), Person (founder) and BreadcrumbList.

## Outstanding (requires hosting and accounts)

- [ ] Live delivery of an enquiry email via Resend, including SPF/DKIM pass
- [ ] PageSpeed Insights / Core Web Vitals on the live domain (mobile and desktop)
- [ ] Real-device check: iPhone Safari, Android Chrome, desktop Edge/Safari
- [ ] Screen-reader spot check (VoiceOver or NVDA) on Home and Contact. Automated tools catch
      roughly a third to a half of accessibility issues; a short manual pass is recommended
- [ ] Social preview check in LinkedIn Post Inspector
- [ ] Google Rich Results Test on a service page and an article
