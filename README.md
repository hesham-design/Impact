# Impact Advisory — corporate website

Production source for **www.impactnow.io**.
Built with Next.js 16, React 19, TypeScript and Tailwind CSS 4.

| Document | What it covers |
|---|---|
| `docs/CONTENT-GUIDE.md` | How to edit text, services, the founder profile, offices and articles |
| `docs/DEPLOYMENT.md` | Hosting, domain, email delivery and go-live steps |
| `docs/LAUNCH-CHECKLIST.md` | Everything to confirm before and after launch |
| `docs/QA-REPORT.md` | What was tested, how, and the results |
| `docs/MAINTENANCE.md` | Post-launch routine, updates and growth recommendations |

## Run it locally

Requires Node.js 20.9 or later.

```bash
npm install
cp .env.example .env.local   # optional for local work
npm run dev                  # http://localhost:3000
```

In development, enquiries submitted through the contact form are printed to the
terminal instead of emailed, so the form can be tested without any accounts.

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Local development server |
| `npm run build` | Production build (also type-checks) |
| `npm start` | Serve the production build |
| `npm run typecheck` | TypeScript check only |
| `npm run check:content` | Lists placeholders and missing settings before launch |

## Project structure

```
content/            Everything Impact edits: site settings, services, models, founder, articles
  site.ts           Name, tagline, offices, email, LinkedIn, navigation, enquiry topics
  services.ts       The five expertise pages
  models.ts         The three engagement models and "how engagements start"
  founder.ts        Founder & Leadership profile(s)
  insights/*.md     Articles (Markdown)
app/                Pages and routes (one folder per URL)
  api/contact/      Secure server-side enquiry handler
components/         Reusable interface components
lib/                Article loader, SEO helpers, form validation, rate limiting
public/brand/       Logo files (SVG, navy and white)
```
