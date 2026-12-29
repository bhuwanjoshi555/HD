# Image structured data update

- The shared `lib/image-schema.ts` helper uses the existing image rights register and explicitly verified creator/rights-holder fields in `lib/image-credits.ts`.
- The article hero remains the primary image. Inline editorial images now carry metadata through `associatedMedia`.
- Images include `name`, `contentUrl`, `url`, caption, dimensions, credit, licence, source page, and verified creator/copyright notice as applicable.
- The original photographer of the Hillary/Tenzing image is not independently established; the credited rights holder is not falsely identified as the photographer. Museum records credit the museum and do not identify an individual photographer. No new copyright claim is made for the 1939 public-domain photograph.
- The publisher logo includes a name and content URL; its creator and copyright owner are not asserted because the user-supplied brand asset was not independently checked.
- No visible captions, photos, design, or article content changed.

Run `npm run lint`, `npm run build`, and `python3 scripts/check-site.py` to validate locally. After deployment, use Google Search Console's live URL test and request indexing as appropriate. Optional fields lacking reliable records may still be reported as recommendations, not critical errors.
