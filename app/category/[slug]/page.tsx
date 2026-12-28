import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata, absoluteUrl } from "@/lib/site";
import { imageCredits } from "@/lib/image-credits";
import { notFound } from "next/navigation";
import { articles, categories, categoryIntros, getCategory, slugify } from "@/lib/articles";
import { ArticleCard } from "@/components/ArticleCard";

export function generateStaticParams() {
  return categories.map((category) => ({ slug: slugify(category) }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  const first = articles.find(item => item.category === category);
  const credit = first ? imageCredits[first.image] : undefined;
  return pageMetadata(`/category/${slug}`, category, categoryIntros[category],
    first && credit ? { url: first.image, width: credit.width, height: credit.height, alt: first.imageAlt } : undefined);
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();
  const matching = articles.filter((article) => slugify(article.category) === slug);
  return (
    <main id="main-content" tabIndex={-1} className="shell category-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: category, item: absoluteUrl(`/category/${slug}`) }
        ]
      }).replace(/</g, "\\u003c") }} />
      <nav className="page-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">{category}</span></nav>
      <h1>{category}</h1>
      <p className="category-intro">{categoryIntros[category]}</p>
      {matching.length ? (
        <div className="article-grid">
          {matching.map((article) => <ArticleCard key={article.slug} article={article} headingLevel="h2" />)}
        </div>
      ) : <p className="empty-state">No stories in this section yet. New reporting will appear here.</p>}
    </main>
  );
}
