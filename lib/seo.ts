import type { Metadata } from "next";
import { site } from "@/content/site";

export function absoluteUrl(pathname = "/") {
  return `${site.url}${pathname === "/" ? "" : pathname}`;
}

const ogImage = { url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name}: Strategy. Execution. Impact.` };

export function pageMetadata({
  title,
  description,
  path,
  noindex,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  type?: "website" | "article";
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: { title, description, url: absoluteUrl(path), siteName: site.name, type, locale: "en_GB", images: [ogImage] },
    twitter: { card: "summary_large_image", title, description, images: [ogImage.url] },
    robots: noindex ? { index: false, follow: true } : undefined,
  };
}
