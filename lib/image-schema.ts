import { imageCredits } from "./image-credits";
import { absoluteUrl } from "./site";

/** Metadata for documentary images, independent of the on-page captions. */
export function imageSchema(src: string, caption?: string) {
  const credit = imageCredits[src];
  const contentUrl = absoluteUrl(src);
  return {
    "@type": "ImageObject",
    url: contentUrl,
    contentUrl,
    ...(credit ? {
      name: credit.title,
      caption: caption ?? credit.caption,
      width: credit.width,
      height: credit.height,
      creditText: credit.credit,
      ...(credit.licenseUrl ? { license: credit.licenseUrl } : {}),
      ...(credit.source ? { acquireLicensePage: credit.source } : {}),
      ...(credit.creator ? { creator: credit.creator } : {}),
      ...(credit.copyrightNotice ? { copyrightNotice: credit.copyrightNotice } : {})
    } : caption ? { name: caption, caption } : {})
  };
}
