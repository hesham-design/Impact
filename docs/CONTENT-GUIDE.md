# Content editing guide

All website text that changes over time lives in the `content/` folder. You never
need to touch page layouts to update copy. After any edit, the site rebuilds
automatically when changes are pushed to the connected Git repository (see
`DEPLOYMENT.md`). Most hosts, including Vercel and GitHub, let you edit these files
directly in the browser.

**Golden rule:** keep quotation marks, commas and brackets exactly as they are. Change
only the words between the quotation marks. If a build fails after an edit, the error
message names the file and line.

---

## 1. Contact details, offices and tagline — `content/site.ts`

| Setting | Notes |
|---|---|
| `tagline` | "We advise and execute." Shown in the hero and footer |
| `offices` | Manama (HQ), Jeddah, Cairo. Add or remove lines to change locations |
| `contact.email` | Hesham@impactnow.me |
| `contact.phone` | `null` hides it. To show: `"+973 0000 0000"` |
| `contact.linkedin` | `null` hides it. To show: `"https://www.linkedin.com/company/…"` |
| `responseTime` | "within two business days". Used on the contact and thank-you pages |
| `enquiryTopics` | The options in the contact form's "What would you like to discuss?" list |

Any field set to `null` is hidden automatically. No empty placeholders appear on the site.

## 2. Expertise pages — `content/services.ts`

Each service is one block. Every page section maps to a field:

| Field | Where it appears |
|---|---|
| `title`, `summary` | Cards on the homepage and Expertise page |
| `headline`, `intro` | Top of the service page |
| `challenges` | "Situations where leaders call us" |
| `approach` | The four-step navy band |
| `offerings` | "What we offer" |
| `callout` | Optional highlighted box (used on Business Transformation) |
| `deliverables`, `outcomes` | "What you receive" / "What changes" |
| `models` | Which engagement models are listed: `"retainer"`, `"fractional"`, `"project"` |
| `scopeNote` | Small-print scope statement (regulatory boundaries) |
| `seo.title` | Search result title. Keep under about 45 characters |
| `seo.description` | Search result description. Aim for 140–160 characters |
| `flagship: true` | Shows the navy "Flagship capability" card. Use on one service only |

**To add a service:** copy an entire block from `{` to `},`, paste it below, and give it a
new `slug` (lower case, hyphens, e.g. `"m-a-investment-advisory"`). The page, card, footer
link and sitemap entry are created automatically.

**M&A & Investment Advisory** was deliberately removed. If you reinstate it, obtain advice on
CBB (Bahrain), CMA (Saudi Arabia) and FRA (Egypt) licensing before publishing valuation or
investment-advisory language.

## 3. Founder & Leadership — `content/founder.ts`

- **Photograph:** save a portrait (JPG or WebP, at least 1200px tall, 4:5 ratio works best) as
  `public/images/team/hesham-salama.jpg`, then set `photo: "/images/team/hesham-salama.jpg"`.
  Until then, a navy monogram panel is shown.
- **LinkedIn:** set `linkedin: "https://www.linkedin.com/in/…"`.
- **Adding a partner:** copy the whole profile block inside `leaders: [ … ]`. They appear on
  the same page in order.

Only publish verified, approved biographical information.

## 4. Insights (articles) — `content/insights/`

Each article is one Markdown file. The file name becomes the web address:
`why-strategies-fail-in-execution.md` → `/insights/why-strategies-fail-in-execution`.

**To publish a new article**, create a file such as `content/insights/my-new-article.md`:

```markdown
---
title: "Your Article Title"
description: "One or two sentences used on cards and in search results."
category: strategy-execution
date: 2026-12-15
author: hesham
draft: true
---

Opening paragraph.

## A section heading

Paragraph text. **Bold** and [links](https://example.com) work.

- Bullet point
- Another bullet
```

| Front-matter field | Allowed values |
|---|---|
| `category` | `strategy-execution`, `ceo-board-leadership`, `business-transformation`, `gcc-market-perspectives`, `organisational-performance`, `leadership-culture` |
| `author` | `hesham` (the `slug` of a profile in `founder.ts`) |
| `draft` | `true` keeps it off the live site; change to `false` to publish |

Articles appear newest first. Search, category pages, the sitemap, reading time and related
links update automatically.

**Previewing drafts:** on a preview deployment, set the environment variable
`NEXT_PUBLIC_SHOW_DRAFTS=true`. Drafts then appear with a "Draft" label, and the preview is
automatically blocked from search engines. Never set this on the live site.

## 5. Engagement models — `content/models.ts`

Edit the three models and the four "How engagements start" steps. The FAQ text lives in
`app/advisory-models/page.tsx` (the `faqs` list near the top).

## 6. Homepage-only text

The hero, "Why Impact" differentiators and "How we work" steps are near the top of
`app/page.tsx` in clearly named lists (`modelSteps`, `differentiators`, `process`).

## 7. Legal pages

`app/privacy/page.tsx`, `app/terms/page.tsx` and `app/cookies/page.tsx` contain
[bracketed placeholders] and a visible "Draft for legal review" banner. After legal review,
replace the bracketed text and delete the banner component from `components/legal-page.tsx`.

## 8. Before you publish anything

```bash
npm run check:content
```

This lists remaining placeholders, draft articles and missing settings.

## Future: Arabic

The layout uses direction-neutral spacing throughout and the arrow icons flip
automatically, so an Arabic (right-to-left) version can be added as a `/ar` section. Do not
publish machine translations. Arabic copy should be professionally translated and approved.
