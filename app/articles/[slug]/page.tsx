import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { articles, formatDate, getArticle, getRelatedArticles, slugify } from "@/lib/articles";
import { absoluteUrl, publisherSchema, siteConfig } from "@/lib/site";
import { ImageCredit } from "@/components/ImageCredit";
import { imageCredits } from "@/lib/image-credits";
import { imageSchema } from "@/lib/image-schema";
import { CitedText, EditorialFeature, headingId } from "@/components/EditorialFeature";
import { ArticleScrollTop } from "@/components/ArticleScrollTop";
import { InstagramEmbed } from "@/components/InstagramEmbed";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  const credit = imageCredits[article.image];
  return {
    title: article.seoTitle ?? article.title,
    description: article.metaDescription ?? article.excerpt,
    alternates: { canonical: `/articles/${article.slug}` },
    openGraph: {
      type: "article",
      siteName: siteConfig.name,
      url: `/articles/${article.slug}`,
      title: article.title,
      description: article.metaDescription ?? article.excerpt,
      publishedTime: article.date,
      ...(article.updated ? { modifiedTime: article.updated } : {}),
      authors: [absoluteUrl("/about#editorial-desk")],
      section: article.category,
      images: [{ url: article.image, alt: article.imageAlt, ...(credit ? { width: credit.width, height: credit.height } : {}) }]
    },
    twitter: { card: "summary_large_image", title: article.title, description: article.metaDescription ?? article.excerpt, images: [article.image] }
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const related = getRelatedArticles(article);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": article.category === "Mountain Chronicles" ? "Article" : "NewsArticle",
    "@id": absoluteUrl(`/articles/${article.slug}#article`),
    inLanguage: "en",
    articleSection: article.category,
    url: absoluteUrl(`/articles/${article.slug}`),
    headline: article.title,
    description: article.metaDescription ?? article.excerpt,
    image: [imageSchema(article.image, article.imageCaption)],
    associatedMedia: article.body.flatMap(block =>
      typeof block !== "string" && "image" in block && block.image !== article.image
        ? [imageSchema(block.image, block.caption)]
        : []
    ),
    datePublished: article.date,
    ...(article.updated ? { dateModified: article.updated } : {}),
    author: { "@type": "Organization", name: article.author, url: absoluteUrl("/about#editorial-desk") },
    publisher: publisherSchema(),
    mainEntityOfPage: { "@type": "WebPage", "@id": absoluteUrl(`/articles/${article.slug}`) }
  };

  const wordText = article.body.flatMap(block => {
    if (typeof block === "string") return [block];
    if ("heading" in block) return [block.heading];
    if ("facts" in block) return block.facts.flatMap(f => [f.label, f.value, f.note ?? ""]);
    if ("timeline" in block) return block.timeline.flatMap(e => [e.title, e.detail]);
    if ("route" in block) return block.route.flatMap(s => [s.label, s.detail]);
    if ("profiles" in block) return block.profiles.flatMap(p => [p.name, p.role, p.detail]);
    if ("table" in block) return block.table.flat();
    if ("list" in block) return block.list.map(item => typeof item === "string" ? item : item.text);
    return [];
  }).join(" ").replace(/\[\d+\]/g, "");
  const bodyWords = wordText.trim().split(/\s+/).length;
  const readingMinutes = Math.ceil(bodyWords / 200);
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: new URL("/", siteConfig.url).toString() },
      { "@type": "ListItem", position: 2, name: article.category, item: new URL(`/category/${slugify(article.category)}`, siteConfig.url).toString() },
      { "@type": "ListItem", position: 3, name: article.title, item: new URL(`/articles/${article.slug}`, siteConfig.url).toString() }
    ]
  };
  const renderText = (text: string) => article.feature ? <CitedText text={text}/> : text;

  return (
    <main id="main-content" tabIndex={-1} className={`shell article-page${article.feature ? " longform-feature" : ""}`}>
      <ArticleScrollTop key={article.slug} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({ ...jsonLd, wordCount: bodyWords }).replace(/</g, "\\u003c") }}
      />
      {article.feature && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c") }} />}
      <nav className="page-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href={`/category/${slugify(article.category)}`}>{article.category}</Link></nav>
      <div className="article-kicker"><time dateTime={article.date}>{formatDate(article.date)}</time></div>
      <h1>{article.title}</h1>
      <p className="article-deck">{article.excerpt}</p>
      <div className="article-byline">By <Link href="/about#editorial-desk">{article.author}</Link>{article.updated && <> · Updated <time dateTime={article.updated}>{formatDate(article.updated)}</time></>}{article.feature && <> · {readingMinutes} min read</>}</div>
      <figure className="article-hero-figure">
        <Image unoptimized className="article-hero-image" src={article.image} alt={article.imageAlt} width={imageCredits[article.image]?.width ?? 1600} height={imageCredits[article.image]?.height ?? 1000} loading="eager" fetchPriority="high" decoding="async" />
        <ImageCredit src={article.image} caption={article.imageCaption} />
      </figure>
      <div className="article-body">
        {article.body.map((block, index) => {
          // Render related reading consistently at the end; preserve original source data.
          if (typeof block !== "string" && "heading" in block && block.heading === "Related reading") return null;
          const previous = article.body[index - 1];
          if (typeof block !== "string" && "list" in block && previous && typeof previous !== "string" && "heading" in previous && previous.heading === "Related reading") return null;
          if (typeof block === "string") return <p key={index}>{renderText(block)}</p>;
          if ("heading" in block) return <h2 key={index} id={article.feature ? (block.anchor ?? headingId(block.heading)) : undefined}>{block.heading}</h2>;
          if ("facts" in block || "timeline" in block || "route" in block || "geography" in block || "profiles" in block || "references" in block) return <EditorialFeature key={index} block={block} />;
          if ("image" in block) return (
            <figure key={index} className={`article-figure${block.variant === "artifact" ? " artifact-figure" : block.variant === "portrait" ? " portrait-figure" : ""}`}>
              <Image unoptimized src={block.image} alt={block.alt} width={imageCredits[block.image]?.width ?? 1600} height={imageCredits[block.image]?.height ?? 1000} loading="lazy" decoding="async" />
              <ImageCredit src={block.image} caption={block.caption} />
            </figure>
          );
          if ("instagram" in block) return <InstagramEmbed key={index} permalink={block.instagram} account={block.account} />;
          if ("list" in block) return (
            <ul key={index}>
              {block.list.map((item, i) => <li key={i}>{typeof item === "string" ? renderText(item) : <a href={item.href}>{item.text}</a>}</li>)}
            </ul>
          );
          const [head, ...rows] = block.table;
          return (
            <div key={index} className="table-scroll" role="region" aria-label="Article data table" tabIndex={0}>
              <table className={article.feature ? "feature-comparison" : undefined}>
                <thead><tr>{head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
                <tbody>{rows.map((row) => <tr key={row[0]}>{row.map((cell, i) => <td key={i}>{cell}</td>)}</tr>)}</tbody>
              </table>
            </div>
          );
        })}
      </div>
      {related.length > 0 && <section className="related-reading" aria-labelledby="related-heading">
        <div className="section-head"><h2 id="related-heading">Related reading</h2></div>
        <ul>
          {related.map(item => <li key={item.slug}>
            <span className="related-category">{item.category}</span>
            <Link href={`/articles/${item.slug}`}>{item.title}<span aria-hidden="true"> →</span></Link>
          </li>)}
        </ul>
        <Link className="section-link" href={`/category/${slugify(article.category)}`}>More from {article.category}</Link>
      </section>}
    </main>
  );
}
