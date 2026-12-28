import Link from "next/link";
import { articles, categories, categoryIntros, slugify } from "@/lib/articles";
import { ArticleCard } from "@/components/ArticleCard";
import { ImageCredit } from "@/components/ImageCredit";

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
    <main>
      <section className="hero">
        <div className="hero-image" />
        <div className="shell hero-content">
          <div className="eyebrow">Mountaineering news and the stories worth keeping</div>
          <h1>The mountains have stories.<br /><em>We bring them to the world.</em></h1>
          <p>Independent reporting on what is happening in the world’s great ranges, the biggest stories of 2026 and the writing that has stood the test of time.</p>
          <Link href="#sections" className="hero-cta">Read the latest <span aria-hidden="true">↓</span></Link>
        </div>
      </section>
      <figure className="shell home-image-credit">
        <ImageCredit src="/images/everest-sunrise.webp" />
      </figure>

      <section className="shell featured-section">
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
                <Link href={`/category/${slugify(section.category)}`} className="section-link">View all</Link>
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
