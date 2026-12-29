import type { Metadata } from "next";

export const siteConfig = {
  name: "Himalayan Dispatch",
  description: "Independent mountaineering journalism covering expeditions, first ascents, climbing history and mountain exploration around the world.",
  // Use the production custom domain, even when rendering on a deployment preview.
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.himalayandispatch.com").replace(/\/+$/, ""),
  contactEmail: "contact.himalayandispatch@gmail.com",
  socialImage: {
    url: "/images/himalayan-hero.webp",
    width: 1774,
    height: 887,
    alt: "Illustrated Himalayan peaks at golden sunrise"
  }
};

export function absoluteUrl(path: string) {
  return new URL(path, siteConfig.url + "/").toString();
}

/** Metadata for non-article pages. No shared homepage canonical is inherited. */
export function pageMetadata(path: string, title: string, description: string, image = siteConfig.socialImage): Metadata {
  return {
    title, description,
    alternates: { canonical: path },
    openGraph: {
      type: "website", siteName: siteConfig.name, url: path,
      title: `${title} | ${siteConfig.name}`, description,
      images: [image]
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`, description, images: [image.url]
    }
  };
}

export function publisherSchema() {
  return {
    "@type": "Organization",
    "@id": absoluteUrl("/#publisher"),
    name: siteConfig.name,
    url: absoluteUrl("/"),
    logo: {
      "@type": "ImageObject", name: "Himalayan Dispatch logo", url: absoluteUrl("/images/logo.png"), contentUrl: absoluteUrl("/images/logo.png"), width: 900, height: 440
    }
  };
}
