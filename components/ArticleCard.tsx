import Link from "next/link";
import { formatDate, type Article } from "@/lib/articles";

export function ArticleCard({ article, featured = false }: { article: Article; featured?: boolean }) {
  return (
    <article className={`article-card ${featured ? "article-featured" : ""}`}>
      <Link href={`/articles/${article.slug}`} className="card-image-link">
        {/* Remote editorial images are intentionally rendered with a plain img tag. */}
        <img className="card-image" src={article.image} alt={article.imageAlt} style={{ objectPosition: article.imagePosition }} />
      </Link>
      <div className="card-copy">
        <div className="kicker">{article.category} <span aria-hidden="true"> / </span> <time dateTime={article.date}>{formatDate(article.date)}</time></div>
        <h2><Link href={`/articles/${article.slug}`}>{article.title}</Link></h2>
        <p>{article.excerpt}</p>
        <Link className="read-link" href={`/articles/${article.slug}`}>Read the story <span aria-hidden="true">→</span></Link>
      </div>
    </article>
  );
}
