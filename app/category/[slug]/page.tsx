import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { articles, categories, categoryIntros, getCategory, slugify } from "@/lib/articles";
import { ArticleCard } from "@/components/ArticleCard";

export function generateStaticParams() {
  return categories.map((category) => ({ slug: slugify(category) }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const category = getCategory(params.slug);
  if (!category) return {};
  return {
    title: category,
    description: categoryIntros[category],
    alternates: { canonical: `/category/${params.slug}` }
  };
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const category = getCategory(params.slug);
  if (!category) notFound();
  const matching = articles.filter((article) => slugify(article.category) === params.slug);
  return (
    <main className="shell category-page">
            <h1>{category}</h1>
      <p className="category-intro">{categoryIntros[category]}</p>
      {matching.length ? (
        <div className="article-grid">
          {matching.map((article) => <ArticleCard key={article.slug} article={article} />)}
        </div>
      ) : <p className="empty-state">No stories in this section yet. New reporting will appear here.</p>}
    </main>
  );
}
