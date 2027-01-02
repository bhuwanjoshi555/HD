import { humlaFirstAscents2026 } from "./humla-first-ascents-2026";
import { peak412026 } from "./peak-41-2026";
import { himlungAvalanche2026 } from "./himlung-avalanche-2026";
import { nangaParbatSki2026 } from "./nanga-parbat-ski-2026";
import { jostKobuschRetreat2027 } from "./jost-kobusch-retreat-2027";
import { charlieEngleEverest2027 } from "./charlie-engle-everest-2027";
import { indianCoastGuardEverest2027 } from "./indian-coast-guard-everest-2027";
import { apiHimalWinter2026 } from "./api-himal-winter-2026";
import { rakaposhiWinter2026 } from "./rakaposhi-winter-2026";
import { gurezAvalanche2026 } from "./gurez-avalanche-2026";
import { changabang1974 } from "./changabang-1974";
import { indianMountaineering2026 } from "./indian-mountaineering-2026";
import { karakoram2026 } from "./karakoram-2026";
import { jostKobuschSecondPush2026 } from "./jost-kobusch-second-push-2026";
import { himalayanAvalanche2026 } from "./himalayan-avalanche-2026";
import { broadPeakWinter2026 } from "./broad-peak-winter-2026";
import { dkd2022 } from "./dkd-2022";
import { nandaDeviEast2019 } from "./nanda-devi-east-2019";
import { nandaDevi1976 } from "./nanda-devi-1976";
import { nandaDevi1936 } from "./nanda-devi-1936";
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
  | { heading: string; anchor?: string }
  | { geography: "humla-2026-peaks" | "nanga-parbat-ski-2026" | "nanda-devi-east-2019" | "dkd-2022" | "kobusch-elevation-2026" | "broad-peak-winter-2026" | "gangapurna-2026" | "everest-2026-routes" | "everest-2026-summits" | "karakoram-2026-region" | "india-2026-region" | "purja-2019-legacy" | "avalanche-2026-region" }
  | { image: string; alt: string; caption: string; variant?: "artifact" | "portrait" }
  | { facts: { label: string; value: string; note?: string }[]; factsTitle?: string; note?: string }
  | { timeline: { date: string; title: string; detail: string }[] }
  | { route: { label: string; level?: string; detail: string }[]; note: string; routeTitle?: string; routeEyebrow?: string; routeIllustration?: "changabang-1974" | "everest-1953" | "annapurna-1950" | "nanda-devi-1936" | "nanda-devi-1976" | "kobusch-west-ridge" | "kedartal" | "manaslu-2026" }
  | { profiles: { name: string; role: string; detail: string }[] }
  | { references: { id: number; title: string; url: string; description: string }[] }
  | { instagram: string; account: string }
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
  humlaFirstAscents2026,
  peak412026,
  himlungAvalanche2026,
  nangaParbatSki2026,
  jostKobuschRetreat2027,
  charlieEngleEverest2027,
  indianCoastGuardEverest2027,
  apiHimalWinter2026,
  rakaposhiWinter2026,
  gurezAvalanche2026,
  changabang1974,
  indianMountaineering2026,
  karakoram2026,
  jostKobuschSecondPush2026,
  himalayanAvalanche2026,
  broadPeakWinter2026,
  jostKobusch2026,
  nirmalPurja2026,
  everest2026,
  manaslu2026,
  gangapurna2026,
  kedartal2026,
  dkd2022,
  nandaDeviEast2019,
  nandaDevi1976,
  nandaDevi1936,
  everest1953,
  annapurna1950
];

// Newest first. Dates are ISO strings (YYYY-MM-DD) so they sort correctly.
export const articles: Article[] = [...rawArticles].sort((a, b) => b.date.localeCompare(a.date));

export const categories = [
  "Fresh Dispatches",
  "2026 in the Mountains",
  "Mountain Chronicles"
];

export const categoryIntros: Record<string, string> = {
  "Fresh Dispatches": "Expedition updates and mountain news from around the world. Follow changing objectives, rescue reports and the conditions shaping climbs as they unfold.",
  "2026 in the Mountains": "The defining mountaineering stories of 2026, from Indian Himalayan expeditions and Karakoram ascents to the year’s major high-altitude climbing seasons.",
  "Mountain Chronicles": "The history of mountaineering through landmark ascents, ambitious expeditions, tragedies and the people whose lives shaped exploration in the mountains."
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
  "humla-first-ascents-daara-peak-2026": ["peak-41-bon-matin-alpine-ascent-2026", "indian-mountaineering-2026-first-ascents-expeditions", "api-himal-winter-expedition-2026-27-nepal-mountain-guides"],
  "peak-41-bon-matin-alpine-ascent-2026": ["andrzej-bargiel-nanga-parbat-ski-descent-2026", "gangapurna-west-japanese-climbers-die", "karakoram-climbing-season-2026-k2-gasherbrum-new-routes"],
  "himlung-himal-avalanche-2026-nepal": ["manaslu-season-cancelled-autumn-2026", "gangapurna-west-japanese-climbers-die", "draupadi-ka-danda-ii-avalanche-2022"],
  "andrzej-bargiel-nanga-parbat-ski-descent-2026": ["karakoram-climbing-season-2026-k2-gasherbrum-new-routes", "broad-peak-winter-2026-27", "everest-2026-record-season"],
  "jost-kobusch-everest-winter-descent-january-2027": ["jost-kobusch-everest-winter-second-push-december-29", "jost-kobusch-everest-west-ridge-backpack", "broad-peak-winter-2026-27"],
  "charlie-engle-dead-sea-to-everest-expedition-2027": ["indian-coast-guard-everest-expedition-2027", "manaslu-season-cancelled-autumn-2026", "everest-2026-record-season"],
  "indian-coast-guard-everest-expedition-2027": ["indian-mountaineering-2026-first-ascents-expeditions", "everest-1953-first-ascent", "everest-2026-record-season"],
  "api-himal-winter-expedition-2026-27-nepal-mountain-guides": ["rakaposhi-winter-2026-27-abid-baig-yanick-ueltschi", "indian-mountaineering-2026-first-ascents-expeditions", "broad-peak-winter-2026-27"],
  "rakaposhi-winter-2026-27-abid-baig-yanick-ueltschi": ["broad-peak-winter-2026-27", "karakoram-climbing-season-2026-k2-gasherbrum-new-routes", "jost-kobusch-everest-winter-second-push-december-29"],
  "gurez-avalanche-2026-kashmir": ["himalayan-avalanche-crisis-december-2026", "kedartal-trek-avalanche-uttarkashi", "draupadi-ka-danda-ii-avalanche-2022"],
  "changabang-1974-first-ascent": ["nanda-devi-1936-first-ascent", "nanda-devi-unsoeld-1976", "martin-moran-nanda-devi-east-2019"],
  "indian-mountaineering-2026-first-ascents-expeditions": ["karakoram-climbing-season-2026-k2-gasherbrum-new-routes", "nanda-devi-1936-first-ascent", "martin-moran-nanda-devi-east-2019"],
  "karakoram-climbing-season-2026-k2-gasherbrum-new-routes": ["indian-mountaineering-2026-first-ascents-expeditions", "broad-peak-winter-2026-27", "everest-2026-record-season"],
  "jost-kobusch-everest-winter-second-push-december-29": ["jost-kobusch-everest-winter-descent-january-2027", "jost-kobusch-everest-west-ridge-backpack", "broad-peak-winter-2026-27"],
  "himalayan-avalanche-crisis-december-2026": ["gurez-avalanche-2026-kashmir", "kedartal-trek-avalanche-uttarkashi", "draupadi-ka-danda-ii-avalanche-2022", "broad-peak-winter-2026-27"],
  "broad-peak-winter-2026-27": ["jost-kobusch-everest-winter-second-push-december-29", "nirmal-purja-killed-broad-peak-avalanche", "everest-2026-record-season"],
  "draupadi-ka-danda-ii-avalanche-2022": ["himalayan-avalanche-crisis-december-2026", "martin-moran-nanda-devi-east-2019", "kedartal-trek-avalanche-uttarkashi"],
  "martin-moran-nanda-devi-east-2019": ["nanda-devi-1936-first-ascent", "nanda-devi-unsoeld-1976", "draupadi-ka-danda-ii-avalanche-2022"],
  "nanda-devi-unsoeld-1976": ["nanda-devi-1936-first-ascent", "martin-moran-nanda-devi-east-2019", "everest-1953-first-ascent"],
  "nanda-devi-1936-first-ascent": ["changabang-1974-first-ascent", "nanda-devi-unsoeld-1976", "martin-moran-nanda-devi-east-2019"],
  "everest-1953-first-ascent": ["nanda-devi-1936-first-ascent", "annapurna-1950-first-8000er", "everest-2026-record-season", "jost-kobusch-everest-west-ridge-backpack"],
  "annapurna-1950-first-8000er": ["nanda-devi-1936-first-ascent", "everest-1953-first-ascent", "gangapurna-west-japanese-climbers-die", "nirmal-purja-killed-broad-peak-avalanche"],
  "everest-2026-record-season": ["everest-1953-first-ascent", "manaslu-season-cancelled-autumn-2026", "jost-kobusch-everest-west-ridge-backpack"],
  "manaslu-season-cancelled-autumn-2026": ["everest-2026-record-season", "gangapurna-west-japanese-climbers-die", "kedartal-trek-avalanche-uttarkashi"],
  "nirmal-purja-killed-broad-peak-avalanche": ["broad-peak-winter-2026-27", "everest-2026-record-season", "manaslu-season-cancelled-autumn-2026"],
  "gangapurna-west-japanese-climbers-die": ["annapurna-1950-first-8000er", "manaslu-season-cancelled-autumn-2026", "kedartal-trek-avalanche-uttarkashi"],
  "jost-kobusch-everest-west-ridge-backpack": ["jost-kobusch-everest-winter-descent-january-2027", "jost-kobusch-everest-winter-second-push-december-29", "broad-peak-winter-2026-27"],
  "kedartal-trek-avalanche-uttarkashi": ["himalayan-avalanche-crisis-december-2026", "draupadi-ka-danda-ii-avalanche-2022", "gangapurna-west-japanese-climbers-die"]
};

export function getRelatedArticles(article: Article): Article[] {
  const selected = (relatedSlugs[article.slug] ?? []).map(getArticle).filter((item): item is Article => !!item && item.slug !== article.slug);
  if (selected.length) return selected;
  return articles.filter(item => item.slug !== article.slug && item.category === article.category).slice(0, 3);
}
