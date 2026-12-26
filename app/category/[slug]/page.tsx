import type { Metadata } from "next";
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
  return {
    title: category,
    description: categoryIntros[category],
    alternates: { canonical: `/category/${slug}` }
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();
  const matching = articles.filter((article) => slugify(article.category) === slug);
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
