import { everest1953 } from "./everest-1953";
import { annapurna1950 } from "./annapurna-1950";
import { manaslu2026 } from "./manaslu-2026";
import { everest2026 } from "./everest-2026";
import { nirmalPurja2026 } from "./nirmal-purja-2026";
import { gangapurna2026 } from "./gangapurna-2026";
import { jostKobusch2026 } from "./jost-kobusch-2026";
import { kedartal2026 } from "./kedartal-2026";

export type Block =
  | string
  | { heading: string }
  | { image: string; alt: string; caption: string; variant?: "artifact" | "portrait" }
  | { facts: { label: string; value: string; note?: string }[]; note?: string }
  | { timeline: { date: string; title: string; detail: string }[] }
  | { route: { label: string; level?: string; detail: string }[]; note: string; routeTitle?: string; routeEyebrow?: string }
  | { profiles: { name: string; role: string; detail: string }[] }
  | { references: { id: number; title: string; url: string; description: string }[] }
  | { list: (string | { text: string; href: string })[] }
  | { table: string[][] };

export type Article = {
  slug: string;
  title: string;
  category: string;
  date: string;
  updated?: string;
  author: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  imageCaption?: string;
  featured?: boolean;
  feature?: boolean;
  seoTitle?: string;
  metaDescription?: string;
  body: Block[];
};

const rawArticles: Article[] = [
  jostKobusch2026,
  nirmalPurja2026,
  everest2026,
  manaslu2026,
  gangapurna2026,
  kedartal2026,
  everest1953,
  annapurna1950
];

// Newest first. Dates are ISO strings (YYYY-MM-DD) so they sort correctly.
export const articles: Article[] = [...rawArticles].sort((a, b) => b.date.localeCompare(a.date));

export const categories = [
  "Fresh Dispatches",
  "2026 in the Mountains",
  "Summit Classics"
];

export const categoryIntros: Record<string, string> = {
  "Fresh Dispatches": "Expedition updates and mountain news from around the world. Follow changing objectives, rescue reports and the conditions shaping climbs as they unfold.",
  "2026 in the Mountains": "The year’s major climbing stories in context: Everest’s spring season, the Manaslu autumn season and the expeditions that marked 2026.",
  "Summit Classics": "Explore the history of mountaineering through landmark expeditions such as Annapurna in 1950 and Everest in 1953, with archival photographs and the people behind the ascents."
};

export function slugify(value: string) {
  return value.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC"
  });
}

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export function getCategory(slug: string) {
  return categories.find((category) => slugify(category) === slug);
}

// Editorially selected subjects rather than indiscriminate "latest" recommendations.
const relatedSlugs: Record<string, string[]> = {
  "everest-1953-first-ascent": ["annapurna-1950-first-8000er", "everest-2026-record-season", "jost-kobusch-everest-west-ridge-backpack"],
  "annapurna-1950-first-8000er": ["everest-1953-first-ascent", "gangapurna-west-japanese-climbers-die", "nirmal-purja-killed-broad-peak-avalanche"],
  "everest-2026-record-season": ["everest-1953-first-ascent", "manaslu-season-cancelled-autumn-2026", "jost-kobusch-everest-west-ridge-backpack"],
  "manaslu-season-cancelled-autumn-2026": ["everest-2026-record-season", "gangapurna-west-japanese-climbers-die", "kedartal-trek-avalanche-uttarkashi"],
  "nirmal-purja-killed-broad-peak-avalanche": ["annapurna-1950-first-8000er", "everest-2026-record-season", "manaslu-season-cancelled-autumn-2026"],
  "gangapurna-west-japanese-climbers-die": ["annapurna-1950-first-8000er", "manaslu-season-cancelled-autumn-2026", "kedartal-trek-avalanche-uttarkashi"],
  "jost-kobusch-everest-west-ridge-backpack": ["everest-1953-first-ascent", "everest-2026-record-season", "gangapurna-west-japanese-climbers-die"],
  "kedartal-trek-avalanche-uttarkashi": ["gangapurna-west-japanese-climbers-die", "manaslu-season-cancelled-autumn-2026", "jost-kobusch-everest-west-ridge-backpack"]
};

export function getRelatedArticles(article: Article): Article[] {
  const selected = (relatedSlugs[article.slug] ?? []).map(getArticle).filter((item): item is Article => !!item && item.slug !== article.slug);
  if (selected.length) return selected;
  return articles.filter(item => item.slug !== article.slug && item.category === article.category).slice(0, 3);
}
