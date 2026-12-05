# Post-launch maintenance and growth recommendations

## Routine

| Frequency | Task | Owner |
|---|---|---|
| Weekly | Check that enquiries arrive and are answered within the stated response time | Impact |
| Monthly | Publish at least one insight; share it on LinkedIn with a link back to the site | Impact |
| Monthly | Review Search Console: queries, impressions, crawl errors | Impact / web support |
| Monthly | `npm audit`; apply security patches (see below) | Web support |
| Quarterly | Refresh service copy against how engagements are actually being sold | Impact |
| Quarterly | Run PageSpeed Insights and the accessibility audit on key pages | Web support |
| Annually | Legal pages review; check the copyright year and contact details | Impact / counsel |

## Updating dependencies safely

1. Prefer patch releases that have been public for at least two weeks.
2. Update the exact version in `package.json`, then run `npm install`.
3. Run `npm run build`, test the contact form on a preview deployment, then promote it to production.
4. Security advisories for Next.js take priority. Apply them within days, not weeks.

## Measuring what matters

The site's job is to generate qualified advisory conversations, not traffic. Track:

- **Enquiries per month, by topic.** The topic field shows which services draw demand.
- **Qualified enquiry rate.** The share that becomes a scoped conversation.
- **Source of enquiries.** Ask in the first call; LinkedIn and referrals usually dominate for boutique advisory.
- **Search impressions** for the target themes (strategy execution, CEO/board advisory GCC,
  Saudi market entry, fractional CSO). Treat these as directional, not as targets.

## Growth roadmap (recommended order)

1. **Founder photograph and LinkedIn links.** These are the biggest credibility gain for the least effort.
2. **Anonymised case studies.** Two or three short, approved examples (situation → approach →
   outcome) in the Insights section or on service pages. Only for genuine work, with client
   permission, and without invented metrics.
3. **Booking link** (`NEXT_PUBLIC_BOOKING_URL`) for executives who prefer to choose a time.
4. **Saudi and Egypt landing content.** Dedicated sections for Jeddah/KSA and Cairo/Egypt once
   there is a clear service story for each market.
5. **Arabic version.** The layout already supports right-to-left. Commission professional
   translation of the core pages first (Home, Expertise, About, Contact), then add a `/ar`
   section with a language switch.
6. **Additional partners** on the Leadership page as the team grows.
7. **Newsletter** (insights digest), once there is a consistent monthly publishing rhythm.

## Optional future CMS

The current workflow is file-based: editing in GitHub's browser editor, with an automatic
redeploy. That is simple, secure and free. If several people will publish regularly, a headless
CMS such as Sanity, Contentful or Decap can be connected to the same `content` structure
without redesigning the site.
