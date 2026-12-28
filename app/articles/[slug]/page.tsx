import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { articles, formatDate, getArticle, slugify } from "@/lib/articles";
import { siteConfig } from "@/lib/site";
import { ImageCredit } from "@/components/ImageCredit";
import { imageCredits } from "@/lib/image-credits";
import { CitedText, EditorialFeature, headingId } from "@/components/EditorialFeature";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return {
    title: article.seoTitle ?? article.title,
    description: article.metaDescription ?? article.excerpt,
    alternates: { canonical: `/articles/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.metaDescription ?? article.excerpt,
      publishedTime: article.date,
      authors: [article.author],
      images: [{ url: article.image, alt: article.imageAlt }]
    },
    twitter: { card: "summary_large_image", title: article.title, description: article.metaDescription ?? article.excerpt, images: [article.image] }
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": article.feature ? "Article" : "NewsArticle",
    headline: article.title,
    description: article.metaDescription ?? article.excerpt,
    image: [{
      "@type": "ImageObject",
      url: new URL(article.image, siteConfig.url).toString(),
      ...(imageCredits[article.image] ? {
        caption: imageCredits[article.image].caption,
        creditText: imageCredits[article.image].credit,
        license: imageCredits[article.image].licenseUrl,
        acquireLicensePage: imageCredits[article.image].source
      } : {})
    }],
    datePublished: article.date,
    author: { "@type": "Organization", name: article.author },
    publisher: { "@type": "Organization", name: siteConfig.name },
    mainEntityOfPage: `${siteConfig.url}/articles/${article.slug}`
  };

  const headings = article.body.flatMap(block => typeof block !== "string" && "heading" in block ? [block.heading] : []);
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
    <main className={`shell article-page${article.feature ? " longform-feature" : ""}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      {article.feature && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c") }} />}
      <div className="article-kicker">{article.category} · <time dateTime={article.date}>{formatDate(article.date)}</time></div>
      <h1>{article.title}</h1>
      <p className="article-deck">{article.excerpt}</p>
      <div className="article-byline">By {article.author}{article.feature && <> · {readingMinutes} min read</>}</div>
      <figure className="article-hero-figure">
        <img className="article-hero-image" src={article.image} alt={article.imageAlt} width={imageCredits[article.image]?.width} height={imageCredits[article.image]?.height} decoding="async" />
        <ImageCredit src={article.image} caption={article.imageCaption} />
      </figure>
      <div className="article-body">
        {article.feature && <nav className="feature-contents" aria-label="Article contents">
          <details open><summary>In this article</summary><ul>{headings.map(heading => <li key={heading}><a href={`#${headingId(heading)}`}>{heading}</a></li>)}</ul></details>
        </nav>}
        {article.body.map((block, index) => {
          if (typeof block === "string") return <p key={index}>{renderText(block)}</p>;
          if ("heading" in block) return <h2 key={index} id={article.feature ? headingId(block.heading) : undefined}>{block.heading}</h2>;
          if ("facts" in block || "timeline" in block || "route" in block || "profiles" in block || "references" in block) return <EditorialFeature key={index} block={block} />;
          if ("image" in block) return (
            <figure key={index} className={`article-figure${block.variant === "artifact" ? " artifact-figure" : ""}`}>
              <img src={block.image} alt={block.alt} width={imageCredits[block.image]?.width} height={imageCredits[block.image]?.height} loading="lazy" decoding="async" />
              <ImageCredit src={block.image} caption={block.caption} />
            </figure>
          );
          if ("list" in block) return (
            <ul key={index}>
              {block.list.map((item, i) => <li key={i}>{typeof item === "string" ? renderText(item) : <a href={item.href}>{item.text}</a>}</li>)}
            </ul>
          );
          const [head, ...rows] = block.table;
          return (
            <div key={index} className="table-scroll">
              <table className={article.feature ? "feature-comparison" : undefined}>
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
