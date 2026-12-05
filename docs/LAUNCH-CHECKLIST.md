# Launch checklist

## A. Information and approvals from Impact

| Item | Status |
|---|---|
| Firm name: Impact Advisory | ✅ Confirmed |
| Tagline: "We advise and execute." | ✅ Confirmed |
| Logo | ✅ Supplied and in use |
| M&A & Investment Advisory removed | ✅ Done |
| Founder name: Hesham Salama; biography incl. NAQUA, Gallup, ACL, DHL | ✅ Approved |
| Offices: Manama (HQ), Jeddah, Cairo | ✅ In place |
| Email: Hesham@impactnow.me | ✅ In place |
| Five launch articles | ✅ Approved and published |
| Domain: impactnow.io | ✅ Confirmed |
| Founder professional photograph | ⬜ Needed (monogram panel shown until supplied) |
| Company LinkedIn URL / personal LinkedIn URL | ⬜ Needed (hidden until supplied) |
| Phone number (optional) | ⬜ Optional |
| Registered legal entity name and CR number (for legal pages) | ⬜ Needed |
| Legal review of Privacy, Terms and Cookie pages | ⬜ Needed |

### Copy commitments to confirm

These statements appear on the site. Edit them if they don't match how you operate.

- "A senior advisor will reply personally, usually **within two business days**" → `content/site.ts` (`responseTime`)
- "We are **happy to sign a non-disclosure agreement** before detailed discussions" → Advisory Models FAQ
- "Retainers and fractional mandates are typically agreed as a **monthly fee**" → Advisory Models FAQ
- "Every enquiry is **read by a senior advisor**" → contact form

## B. Accounts

| Account | Purpose | Status |
|---|---|---|
| GitHub | Code repository | ⬜ |
| Vercel (Pro recommended for a commercial site) | Hosting | ✅ Account created |
| Resend | Enquiry email delivery | ⬜ |
| Domain registrar access for impactnow.io | DNS records | ⬜ |
| Google Search Console | Search indexing | ⬜ (after launch) |
| Optional: Cloudflare Turnstile, Plausible/GA4, Calendly/Bookings | | ⬜ |

## C. Pre-launch tests (on the preview address)

- [ ] `npm run check:content` shows only accepted items
- [ ] Every main navigation link and footer link works
- [ ] Submit the contact form → arrives at Hesham@impactnow.me → reply goes to the sender
- [ ] Submit with empty fields → clear messages appear under each field
- [ ] Topic buttons pre-select correctly (e.g. "Explore a fractional mandate")
- [ ] View on a phone: menu, hero, cards, form
- [ ] Logo appears in the browser tab; link preview shows the navy share image

## D. Go-live

- [ ] Domain connected; `impactnow.io` redirects to `www.impactnow.io`; HTTPS active
- [ ] MX (mail) records untouched — send a test email to Hesham@impactnow.me
- [ ] Live enquiry test repeated on the real domain
- [ ] Sitemap submitted to Google Search Console and Bing Webmaster Tools
- [ ] PageSpeed Insights run (target: green on desktop and mobile)
- [ ] Website added to the LinkedIn company page and email signatures
