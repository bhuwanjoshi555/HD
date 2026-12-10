import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { articles, formatDate, getArticle } from "@/lib/articles";
import { siteConfig } from "@/lib/site";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const article = getArticle(params.slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/articles/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      publishedTime: article.date,
      authors: [article.author],
      images: [{ url: article.image, alt: article.imageAlt }]
    },
    twitter: { card: "summary_large_image", title: article.title, description: article.excerpt, images: [article.image] }
  };
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = getArticle(params.slug);
  if (!article) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.excerpt,
    image: [article.image],
    datePublished: article.date,
    author: { "@type": "Organization", name: article.author },
    publisher: { "@type": "Organization", name: siteConfig.name },
    mainEntityOfPage: `${siteConfig.url}/articles/${article.slug}`
  };

  return (
    <main className="shell article-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="article-kicker">{article.category} · <time dateTime={article.date}>{formatDate(article.date)}</time></div>
      <h1>{article.title}</h1>
      <p className="article-deck">{article.excerpt}</p>
      <div className="article-byline">By {article.author}</div>
      <img className="article-hero-image" src={article.image} alt={article.imageAlt} />
      <div className="article-body">
        {article.body.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      </div>
    </main>
  );
}
