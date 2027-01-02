import type { MetadataRoute } from "next";
import { articles, categories, slugify } from "@/lib/articles";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const pages = ["", "/about", "/editorial-policy", "/corrections", "/privacy", "/terms", "/contact"].map((path) => ({
    url: `${base}${path}`
  }));
  const categoryPages = categories.map((category) => ({ url: `${base}/category/${slugify(category)}` }));
  const articlePages = articles.map((article) => ({
    url: `${base}/articles/${article.slug}`,
    lastModified: new Date(`${article.updated ?? article.date}T00:00:00Z`)
  }));
  return [...pages, ...categoryPages, ...articlePages];
}
