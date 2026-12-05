import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  // Preview deployments that show drafts must never be indexed.
  if (process.env.NEXT_PUBLIC_SHOW_DRAFTS === "true") return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/contact/thank-you"] }, sitemap: absoluteUrl("/sitemap.xml") };
}
