import { imageCredits } from "@/lib/image-credits";

/** Article captions stay visible; card credits are available via a native disclosure. */
export function ImageCredit({ src, caption, className = "", compact = false }: { src: string; caption?: string; className?: string; compact?: boolean }) {
  const credit = imageCredits[src];
  const description = caption ?? credit?.caption;
  if (!credit && !description) return null;
  if (compact) {
    return (
      <figcaption className={`image-caption ${className}`.trim()}>
        <details className="card-credit-disclosure">
          <summary>{credit?.kind === "map" ? "Map credit" : credit ? "Photo credit" : "Photo details"}</summary>
          <div className="card-credit-content">
            {description && <span className="image-description">{description}</span>}
            {credit && (
              <>
                <span className="image-rights">
                  {credit.kind === "map" ? "Map: " : "Photo: "}{credit.credit} · {credit.source ? <a href={credit.source} target="_blank" rel="noopener noreferrer">{credit.title}</a> : credit.title}
                  {" · "}{credit.licenseUrl ? <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer">{credit.license}</a> : credit.license}
                </span>
                <span className="card-credit-modifications">{credit.changes}.</span>
              </>
            )}
          </div>
        </details>
      </figcaption>
    );
  }
  return (
    <figcaption className={`image-caption ${className}`.trim()}>
      {description && <span className="image-description">{description}</span>}
      {credit && (
        <span className="image-rights">
          {credit.kind === "map" ? "Map: " : "Photo: "}{credit.credit} · {credit.source ? <a href={credit.source} target="_blank" rel="noopener noreferrer">{credit.title}</a> : credit.title}
          {" · "}{credit.licenseUrl ? <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer">{credit.license}</a> : credit.license}
        </span>
      )}
      {credit && (
        <details className="photo-credit-details">
          <summary>{credit.kind === "map" ? "Map details" : "Photo details"}</summary>
          <span>{credit.changes}.</span>
        </details>
      )}
    </figcaption>
  );
}
