export const categories = [
  { slug: "strategy-execution", label: "Strategy Execution" },
  { slug: "ceo-board-leadership", label: "CEO & Board Leadership" },
  { slug: "business-transformation", label: "Business Transformation" },
  { slug: "gcc-market-perspectives", label: "GCC Market Perspectives" },
  { slug: "organisational-performance", label: "Organisational Performance" },
  { slug: "leadership-culture", label: "Leadership & Culture" },
] as const;

export type CategorySlug = (typeof categories)[number]["slug"];

export function categoryLabel(slug: string) {
  return categories.find((c) => c.slug === slug)?.label ?? slug;
}
