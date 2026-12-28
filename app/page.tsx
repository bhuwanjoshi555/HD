import Link from "next/link";
import type { Metadata } from "next";
import { absoluteUrl, publisherSchema, siteConfig } from "@/lib/site";
import { articles, categories, categoryIntros, slugify } from "@/lib/articles";
import { ArticleCard } from "@/components/ArticleCard";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "website", siteName: siteConfig.name, url: "/",
    title: "Himalayan Dispatch | Mountaineering News & Expeditions",
    description: siteConfig.description, images: [siteConfig.socialImage]
  },
  twitter: { card: "summary_large_image", title: "Himalayan Dispatch | Mountaineering News & Expeditions",
    description: siteConfig.description, images: [siteConfig.socialImage.url] }
};

const HOME_LIMIT = 3;

export default function HomePage() {
  const featured = articles.find((article) => article.featured) ?? articles[0];
  const rest = articles.filter((article) => article.slug !== featured.slug);

  // One block per section; a section with no stories is skipped on the home page.
  const sections = categories
    .map((category) => ({
      category,
      items: rest.filter((article) => article.category === category)
    }))
    .filter((section) => section.items.length > 0);

  return (
    <main id="main-content" tabIndex={-1}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            publisherSchema(),
            { "@type": "WebSite", "@id": absoluteUrl("/#website"), name: siteConfig.name,
              url: absoluteUrl("/"), description: siteConfig.description,
              publisher: { "@id": absoluteUrl("/#publisher") }, inLanguage: "en" }
          ]
        }).replace(/</g, "\\u003c")
      }} />
      <section className="hero">
        <div className="hero-image" aria-hidden="true" />
        <div className="shell hero-content">
          <div className="eyebrow">Mountaineering news and the stories worth keeping</div>
          <h1>The mountains have stories.<br /><em>We bring them to the world.</em></h1>
          <p>Independent mountaineering journalism on expeditions, first ascents and the people, places and history of the world’s great ranges.</p>
          <Link href="#lead-story" className="hero-cta">Read the latest <span aria-hidden="true">↓</span></Link>
        </div>
      </section>

      <section className="shell featured-section" id="lead-story">
        <div className="section-head">
          <div><span className="section-label">The lead story</span><h2>On the mountain</h2></div>
        </div>
        <ArticleCard article={featured} featured />
      </section>

      <div id="sections">
        {sections.map((section, index) => (
          <section
            key={section.category}
            className={index % 2 === 0 ? "latest-section" : "shell topic-section"}
          >
            <div className={index % 2 === 0 ? "shell" : undefined}>
              <div className="section-head">
                <div>
                  <h2>{section.category}</h2>
                  <p className="section-intro">{categoryIntros[section.category]}</p>
                </div>
                <Link href={`/category/${slugify(section.category)}`} className="section-link" aria-label={`View all ${section.category} articles`}>{section.items.length > HOME_LIMIT ? "View all" : "Explore section"}</Link>
              </div>
              <div className="article-grid">
                {section.items.slice(0, HOME_LIMIT).map((article) => (
                  <ArticleCard key={article.slug} article={article} />
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
