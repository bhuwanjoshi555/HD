# Everest 1953 editorial feature — 28 December 2026

The existing article slug `/articles/everest-1953-first-ascent` is preserved. The article now contains a researched long-form narrative, expedition fact sheet, timeline, profiles, a not-to-scale South Col route schematic, equipment and altitude science, lesser-known details, then-and-now table, legacy, and 17 linked references. Three additional individually credited photos have been added. See `IMAGE-COPYRIGHT-REGISTER.csv` for exact licence and source records. The old image-audit project is not overwritten.

## Implementation
- Article data: `lib/everest-1953.ts`, imported by `lib/articles.ts`.
- Feature rendering: `components/EditorialFeature.tsx`, `app/articles/[slug]/page.tsx`, and responsive styles in `app/globals.css`.
- Image credits: `lib/image-credits.ts`, `components/ImageCredit.tsx`, and the image register.
- SEO metadata and structured data for the feature. The fallback site URL in `lib/site.ts` now uses the live www.himalayandispatch.com domain; environment overrides remain supported.
- Other article content, dependencies, and existing design are retained.

## Verification
Production build and TypeScript checks passed. ESLint passed with four pre-existing-style warnings about standard HTML image tags. All 17 source citations and nine table-of-contents links resolve to their in-page targets. Five article photos have source and licence links in the static HTML; all 13 editorial WebP asset hashes and decodability were checked. Canonical URL verified. Browser screenshot/viewport checks were unavailable; review the Vercel preview on desktop and mobile before promoting it. Source-licence checks are not a legal guarantee.

## Deployment
Extract the archive, copy the project changes into your existing GitHub repository, commit and push, and review the Vercel deployment. No deployment or GitHub push was made by this update.

## Citation presentation
Numbered inline citation markers are no longer displayed. All 17 reference titles, descriptions, original hyperlinks and existing reference anchors remain in the unnumbered Sources and further reading section; the editorial source IDs remain in the article data.

## Table of contents presentation
The “In this article” box is removed at the reader’s request. All article headings, section anchor IDs and 17 source links are preserved.
