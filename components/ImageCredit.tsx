import { imageCredits } from "@/lib/image-credits";

/** Keep credits visible and technical modification notices available in place. */
export function ImageCredit({ src, caption, className = "" }: { src: string; caption?: string; className?: string }) {
  const credit = imageCredits[src];
  const description = caption ?? credit?.caption;
  if (!credit && !description) return null;
  return (
    <figcaption className={`image-caption ${className}`.trim()}>
      {description && <span className="image-description">{description}</span>}
      {credit && (
        <span className="image-rights">
          {"Photo: "}{credit.credit} · <a href={credit.source} target="_blank" rel="noopener noreferrer">{credit.title}</a>
          {" · "}<a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer">{credit.license}</a>
        </span>
      )}
      {credit && (
        <details className="photo-credit-details">
          <summary>Photo details</summary>
          <span>{credit.changes}.</span>
        </details>
      )}
    </figcaption>
  );
}
