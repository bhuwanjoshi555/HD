# Editorial image audit — 28 December 2026

All ten editorial image placements now reference locally hosted WebP images with explicit Creative Commons licences allowing commercial use, as listed in IMAGE-COPYRIGHT-REGISTER.csv and lib/image-credits.ts. These are source-record checks and not a legal guarantee. Image captions state when photos are historical/contextual rather than depicting the reported event. Original image filenames have been removed to avoid accidental reuse. The supplied logo and site icon are unchanged brand assets; their rights have not been independently audited.

## Notable decisions
- Used a historical aerial photograph of Everest for the Kobusch article rather than an unverified portrait.
- Replaced the unverified composite of ten victims with a contextual photograph of Broad Peak and Gasherbrum IV; the text identifying the individuals is unchanged.
- Used an authentic 1953 photograph of Hillary with Tenzing, with VRT-confirmed licence record; original photographer not independently verified.
- Used a modern photograph of Annapurna I for the 1950 article and identified it as modern.
- The Kedartal source appears to match the previous image; downloaded the licensed original and added attribution.
- Images are resized/re-encoded for local delivery, and responsive cropping may occur; credit and modification information is visible alongside the images.

## Adding future photos
1. Find the exact file's licence record and check that commercial use is allowed. Never assume a news or search image is reusable.
2. Save the original source and licence links, photographer, title, photo date, and any special credit. Retain records of the licence.
3. Download the image locally, and add a matching entry to lib/image-credits.ts, including any changes made and accurate context. Update the register.
4. Reference the local path in lib/articles.ts (or the relevant page). Captions and linked credit/licence are displayed automatically for registered images.
5. Distribute adaptations of CC BY-SA photos under the same or a compatible licence. Do not claim ownership of third-party photos or imply photographer endorsement.

Article factual accuracy, legal ownership of the supplied brand assets, and editorial sources were outside this image-only audit. Verify current news claims before publishing.

## Validation
- `npm ci` installed the dependencies from the existing lockfile.
- `npx tsc --noEmit` passed.
- `npm run build` passed (all 22 static build pages generated).
- `npm run lint` passed with four non-fatal warnings about plain HTML img tags, consistent with the existing image rendering approach.
- Verified all ten WebP files can be decoded, their recorded SHA-256 hashes match, and rendered HTML includes the matching source and licence links; also verified the hero CSS reference and all local image references.
- Browser visual screenshot testing was unavailable in this environment; the site was not published or pushed to GitHub.

## Everest 1953 feature update
Three additional commercially reusable archival or museum-object images have been added, bringing the register to 13 unique editorial image files. The 1958 Caucasus group photograph features John Hunt, and is explicitly distinguished from the 1953 expedition. The ice axe and medal are photographs of historical objects, not reconstructions. The modern Hillary Step photograph is labelled as a later view. All new files have individual source and licence links, credit, modifications and hashes in the register; the existing 1953 hero image is retained. The article now also includes linked documentary references and an original, not-to-scale route schematic.
