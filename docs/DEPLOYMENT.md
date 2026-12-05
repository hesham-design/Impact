# Deployment guide

**Status:** not yet deployed. Vercel account created; domain is impactnow.io. Everything below is
ready to follow once it is.

## Recommended setup

| Need | Recommended | Why | Cost (indicative, confirm on provider sites) |
|---|---|---|---|
| Code repository | GitHub (private repo) | Every edit is versioned; host deploys automatically on each change | Free |
| Hosting | **Vercel** | Built by the makers of Next.js; zero configuration; global CDN including a Middle East edge | Hobby plan is free but non-commercial; a business site should use **Pro** |
| Enquiry email | **Resend** | Simple API, reliable delivery from your own domain | Free tier covers typical enquiry volume |
| Anti-spam (optional) | Cloudflare Turnstile | Invisible check, no puzzles for executives | Free |
| Analytics (optional) | Plausible | Cookieless, so no consent banner needed | Paid, low monthly cost |
| Booking (optional) | Calendly or Microsoft Bookings | Adds a "Book a meeting" button on the contact page | Varies |

Any host that runs Node.js 20.9+ also works (Netlify, AWS Amplify, Azure, a VPS). The site
has one server function, the contact form; every page is pre-built static HTML.

---

## Step 1 — Put the code in GitHub (browser only, ~5 minutes)

1. Sign up or sign in at github.com. Click **+ → New repository**. Name it
   `impact-advisory-website`, choose **Private**, and tick **nothing else** (no README, no
   .gitignore). Click **Create repository**.
2. On the empty repository page, click the **uploading an existing file** link.
3. Unzip `impact-advisory-website.zip` on your computer. Open the `impact-website` folder,
   select **everything inside it** (on Mac press Cmd+A, on Windows Ctrl+A), and drag it onto the
   GitHub upload page. Use Chrome or Edge, which keep the folder structure. You are uploading
   93 files, under GitHub's 100-file limit for a single upload.
4. Check that `package.json` and the `app`, `content` and `docs` folders appear at the top level,
   not inside an extra `impact-website` folder. Then click **Commit changes**.

On a Mac, hidden files such as `.gitignore` may not be selected. That is harmless: the site
builds without them.

Alternatively, using the command line:
   ```bash
   git init && git add . && git commit -m "Initial website"
   git branch -M main
   git remote add origin https://github.com/<account>/impact-advisory-website.git
   git push -u origin main
   ```

## Step 2 — Set up email delivery (Resend)

1. Create an account at resend.com.
2. **Domains → Add domain** → `impactnow.io`. Resend shows DNS records (SPF, DKIM, and
   optionally DMARC). Add them at your domain registrar. Verification usually completes
   within an hour.
3. **API Keys → Create** a key with "Sending access". Copy it once; it is shown only once.

## Step 3 — Deploy to Vercel

1. vercel.com → sign up with GitHub → **Add New Project** → import the repository.
   Framework is detected automatically as Next.js. Leave the build settings at their defaults.
2. **Environment Variables** — add these for *Production* (and *Preview*):

   | Name | Value |
   |---|---|
   | `NEXT_PUBLIC_SITE_URL` | `https://www.impactnow.io` |
   | `RESEND_API_KEY` | the key from Step 2 (mark as **Sensitive**) |
   | `CONTACT_TO_EMAIL` | `Hesham@impactnow.me` |
   | `CONTACT_FROM_EMAIL` | `Impact Advisory Website <website@impactnow.io>` |

   Optional: `NEXT_PUBLIC_TURNSTILE_SITE_KEY` + `TURNSTILE_SECRET_KEY`,
   `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` *or* `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_BOOKING_URL`.
3. **Deploy.** You get a preview address (e.g. `impact-advisory-website.vercel.app`).
   Test it fully using the checklist in `LAUNCH-CHECKLIST.md` before connecting the domain.

## Step 4 — Connect the domain

1. Vercel → Project → **Settings → Domains** → add `www.impactnow.io` and `impactnow.io`.
   Set `impactnow.io` to **redirect** to `www.impactnow.io`.
2. Vercel shows the DNS records to add at your registrar (typically an `A` record for the
   apex and a `CNAME` for `www`). HTTPS certificates are issued automatically.
3. **Do not change your existing MX records.** They control your email inbox
   (Hesham@impactnow.me). Website records and mail records are independent.

## Step 5 — After go-live

1. Submit a real enquiry and confirm it arrives at Hesham@impactnow.me. Reply to it and check
   that the reply goes to the sender (the form sets reply-to automatically).
2. **Google Search Console:** add the property `https://www.impactnow.io`, verify it with a DNS
   record, and submit `https://www.impactnow.io/sitemap.xml`. Repeat in Bing Webmaster Tools.
3. Run PageSpeed Insights (pagespeed.web.dev) on the homepage and a service page.
4. Share a page link in LinkedIn's Post Inspector to confirm the social preview image.

---

## Security notes

- Secrets (`RESEND_API_KEY`, `TURNSTILE_SECRET_KEY`) are used only on the server. Never give
  them a `NEXT_PUBLIC_` prefix, and never commit `.env.local`.
- Security headers (CSP, HSTS, frame protection, and others) are set in `next.config.ts`. If
  you add a third-party script or embed, add its domain to the Content Security Policy there,
  or the browser will block it.
- The contact form validates every field on the server and escapes all input in emails. It
  rejects posts from other websites, uses a hidden honeypot and a minimum completion time,
  supports optional Turnstile, and limits each connection to 5 submissions per 10 minutes.
- Rate limiting is per server instance. On Vercel this is adequate for a low-traffic advisory
  site. If abuse ever occurs, enable Turnstile first; for strict global limits, move the
  limiter to a shared store such as Upstash Redis (`lib/rate-limit.ts`).

## Keeping dependencies current

Package versions are pinned exactly. Update them deliberately (see `MAINTENANCE.md`), then
run `npm run build` and re-test before deploying. Run `npm audit` monthly.
