import Link from "next/link";
import Image from "next/image";
import { ImageCredit } from "@/components/ImageCredit";
import { imageCredits } from "@/lib/image-credits";
import { formatDate, slugify, type Article } from "@/lib/articles";

export function ArticleCard({ article, featured = false, headingLevel = "h3" }: { article: Article; featured?: boolean; headingLevel?: "h2" | "h3" }) {
  const url = `/articles/${article.slug}`;
  const Heading = headingLevel;
  const credit = imageCredits[article.image];
  return (
    <article className={`article-card ${featured ? "article-featured" : ""}`}>
      <figure className="card-figure">
        <Link href={url} className="card-image-link" aria-label={article.title}>
          <Image unoptimized className="card-image" src={article.image} alt={article.imageAlt} width={credit?.width ?? 1600} height={credit?.height ?? 1000} style={{ objectPosition: article.imagePosition }} loading={featured ? "eager" : "lazy"} decoding="async" />
        </Link>
        <ImageCredit src={article.image} caption={article.imageCaption} className="card-image-caption" compact />
      </figure>
      <div className="card-copy">
        <div className="kicker"><Link href={`/category/${slugify(article.category)}`}>{article.category}</Link> <span aria-hidden="true"> / </span> <time dateTime={article.date}>{formatDate(article.date)}</time></div>
        <Heading className="card-title"><Link href={url}>{article.title}</Link></Heading>
        <p>{article.excerpt}</p>
        <Link className="read-link" href={url} aria-label={`Read: ${article.title}`}>Read the story <span aria-hidden="true">→</span></Link>
      </div>
    </article>
  );
}
