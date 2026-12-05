import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { categories } from "@/lib/categories";
import { getInsights, getInsightsByCategory } from "@/lib/insights";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPages = ["/", "/about", "/about/leadership", "/expertise", "/advisory-models", "/insights", "/contact"];
  return [
    ...staticPages.map((p) => ({ url: absoluteUrl(p), lastModified: now, changeFrequency: "monthly" as const, priority: p === "/" ? 1 : 0.8 })),
    ...services.map((s) => ({ url: absoluteUrl(`/expertise/${s.slug}`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.9 })),
    ...getInsights().filter((i) => !i.draft).map((i) => ({ url: absoluteUrl(`/insights/${i.slug}`), lastModified: new Date(i.date), changeFrequency: "yearly" as const, priority: 0.6 })),
    ...categories
      .filter((c) => getInsightsByCategory(c.slug).some((i) => !i.draft))
      .map((c) => ({ url: absoluteUrl(`/insights/category/${c.slug}`), lastModified: now, changeFrequency: "weekly" as const, priority: 0.5 })),
  ];
}
