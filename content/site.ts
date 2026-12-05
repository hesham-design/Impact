/**
 * Site-wide settings. Edit values here; every page reads from this file.
 * Fields set to null are hidden on the live site. Run `npm run check:content`
 * before launch to list anything still missing.
 */
export const site = {
  name: "Impact Advisory",
  shortName: "Impact",
  tagline: "We advise and execute.",
  philosophy: "Strategy must lead to execution. Execution must create measurable impact.",
  description:
    "Impact Advisory is a Bahrain-headquartered strategic management advisory firm. We work with boards, CEOs, investors and executive teams across Saudi Arabia and the GCC to turn strategy into measurable business results.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.impactnow.io").replace(/\/$/, ""),
  locale: "en",
  direction: "ltr" as "ltr" | "rtl",
  headquarters: "Kingdom of Bahrain",
  markets: ["Saudi Arabia", "Bahrain", "United Arab Emirates", "Qatar", "Kuwait", "Oman", "Egypt"],
  /** Office locations, shown on the contact page and footer. */
  offices: [
    { city: "Manama", country: "Bahrain", countryCode: "BH", headquarters: true },
    { city: "Jeddah", country: "Saudi Arabia", countryCode: "SA", headquarters: false },
    { city: "Cairo", country: "Egypt", countryCode: "EG", headquarters: false },
  ],
  contact: {
    // Verified details only. null hides the field on the site.
    email: "Hesham@impactnow.me" as string | null,
    phone: null as string | null,
    linkedin: null as string | null, // full https URL of the company page
  },
  /** Commitments shown on the contact pages. Edit to match how you actually operate. */
  responseTime: "within two business days",
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || null,
} as const;

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Expertise", href: "/expertise" },
  { label: "Advisory Models", href: "/advisory-models" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
] as const;

/** Enquiry types offered in the contact form. `?topic=` pre-selects one. */
export const enquiryTopics = [
  { value: "strategic-conversation", label: "A confidential strategic conversation" },
  { value: "ceo-board", label: "CEO or board advisory" },
  { value: "fractional", label: "A fractional executive mandate" },
  { value: "transformation", label: "Transformation consultation" },
  { value: "market-entry", label: "Saudi Arabia / GCC market entry" },
  { value: "strategy-execution", label: "Strategy and execution" },
  { value: "leadership-culture", label: "Leadership, culture and performance" },
  { value: "strengths", label: "Strengths-based coaching, culture or education" },
  { value: "other", label: "Something else" },
] as const;

export type EnquiryTopic = (typeof enquiryTopics)[number]["value"];
