/**
 * Founder and leadership profiles. Use approved, verified information only.
 * To add a photograph: place a JPG or WebP in /public/images/team/ and set `photo`
 * to its path, e.g. "/images/team/hesham-salama.jpg" (portrait, at least 1200px tall).
 */
export interface Leader {
  slug: string;
  name: string;
  role: string;
  photo: string | null;
  summary: string;
  bio: string[];
  experience: { org: string; role: string }[];
  expertise: string[];
  credentials: string[];
  linkedin: string | null;
}

export const leaders: Leader[] = [
  {
    slug: "hesham",
    name: "Hesham Salama",
    role: "Managing Partner",
    photo: null,
    summary:
      "Senior executive with experience across corporate strategy, P&L leadership, business transformation and organisational excellence in the GCC.",
    bio: [
      "Hesham Salama leads Impact Advisory and is directly involved in its client engagements. He brings senior executive experience across corporate strategy, P&L leadership, business transformation, organisational excellence and leadership development in GCC business environments.",
      "He currently serves as Chief Strategy Officer and Head of Transformation at National Aquaculture Group (NAQUA), a large, fully integrated Saudi aquaculture company. There he leads strategy, the enterprise transformation office, the capital projects PMO, business intelligence and organisational excellence.",
      "Earlier in his career he held senior regional leadership roles at DHL Express, and served as Chief Executive Officer of Arab Culinary & Logistics (ACL).",
      "Hesham is also a Subject Matter Expert and Executive Coach with Gallup, working with leaders on strengths-based development and engagement.",
    ],
    experience: [
      { org: "National Aquaculture Group (NAQUA)", role: "Chief Strategy Officer and Head of Transformation" },
      { org: "Gallup", role: "Subject Matter Expert and Executive Coach" },
      { org: "Arab Culinary & Logistics (ACL)", role: "Chief Executive Officer" },
      { org: "DHL Express", role: "Senior regional leadership roles" },
    ],
    expertise: [
      "Corporate strategy",
      "P&L leadership",
      "Business transformation",
      "Executive advisory",
      "Organisational excellence",
      "Leadership and culture",
      "GCC business environments",
    ],
    credentials: [
      "Prosci Change Management",
      "ILM Leadership Facilitation",
      "Gallup Strengths Coaching",
      "IMD Executive Coaching",
    ],
    linkedin: null,
  },
];

export const founder = leaders[0];
