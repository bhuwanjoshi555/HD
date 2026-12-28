import { imageCredits } from "@/lib/image-credits";

/** Keep title, creator, source, licence and modification notice with every use. */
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
          {" · "}{credit.changes}.
        </span>
      )}
    </figcaption>
  );
}
