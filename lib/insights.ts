import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import { categories, type CategorySlug } from "./categories";
import { leaders } from "@/content/founder";
import { site } from "@/content/site";

const DIR = path.join(process.cwd(), "content", "insights");

export interface InsightMeta {
  slug: string;
  title: string;
  description: string;
  category: CategorySlug;
  date: string;
  author: string;
  authorName: string;
  draft: boolean;
  readingMinutes: number;
}

export interface Insight extends InsightMeta {
  html: string;
}

const showDrafts =
  process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_SHOW_DRAFTS === "true";

function parse(file: string): Insight {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8");
  const { data, content } = matter(raw);
  const slug = file.replace(/\.md$/, "");
  const category = String(data.category) as CategorySlug;
  if (!categories.some((c) => c.slug === category)) {
    throw new Error(`Insight "${slug}" has unknown category "${category}".`);
  }
  for (const key of ["title", "description", "date"]) {
    if (!data[key]) throw new Error(`Insight "${slug}" is missing "${key}" in its front matter.`);
  }
  const words = content.trim().split(/\s+/).length;
  const author = String(data.author ?? "");
  return {
    slug,
    title: String(data.title),
    description: String(data.description),
    category,
    date: new Date(data.date).toISOString().slice(0, 10),
    author,
    authorName: leaders.find((l) => l.slug === author)?.name ?? site.name,
    draft: data.draft === true,
    readingMinutes: Math.max(1, Math.ceil(words / 200)),
    html: marked.parse(content, { async: false }) as string,
  };
}

let cache: Insight[] | null = null;

function all(): Insight[] {
  if (!cache) {
    cache = fs
      .readdirSync(DIR)
      .filter((f) => f.endsWith(".md"))
      .map(parse)
      .filter((i) => showDrafts || !i.draft)
      .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title)));
  }
  return cache;
}

const strip = ({ html: _html, ...meta }: Insight): InsightMeta => meta;

export function getInsights(): InsightMeta[] {
  return all().map(strip);
}

export function getInsight(slug: string): Insight | undefined {
  return all().find((i) => i.slug === slug);
}

export function getInsightsByCategory(category: string): InsightMeta[] {
  return getInsights().filter((i) => i.category === category);
}
