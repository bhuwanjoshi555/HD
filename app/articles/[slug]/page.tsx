import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { articles, formatDate, getArticle } from "@/lib/articles";
import { siteConfig } from "@/lib/site";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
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

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.excerpt,
    image: [new URL(article.image, siteConfig.url).toString()],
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
      <img className="article-hero-image" src={article.image} alt={article.imageAlt} style={{ objectPosition: article.imagePosition }} />
      {article.imageCaption && <p className="image-caption">{article.imageCaption}</p>}
      <div className="article-body">
        {article.body.map((block, index) => {
          if (typeof block === "string") return <p key={index}>{block}</p>;
          if ("heading" in block) return <h2 key={index}>{block.heading}</h2>;
          if ("image" in block) return (
            <figure key={index} className="article-figure">
              <img src={block.image} alt={block.alt} />
              <figcaption className="image-caption">{block.caption}</figcaption>
            </figure>
          );
          if ("list" in block) return (
            <ul key={index}>
              {block.list.map((item, i) => <li key={i}>{typeof item === "string" ? item : <a href={item.href}>{item.text}</a>}</li>)}
            </ul>
          );
          const [head, ...rows] = block.table;
          return (
            <div key={index} className="table-scroll">
              <table>
                <thead><tr>{head.map((cell) => <th key={cell}>{cell}</th>)}</tr></thead>
                <tbody>{rows.map((row) => <tr key={row[0]}>{row.map((cell, i) => <td key={i}>{cell}</td>)}</tr>)}</tbody>
              </table>
            </div>
          );
        })}
      </div>
    </main>
  );
}
