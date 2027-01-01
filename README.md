# Himalayan Dispatch

Independent mountaineering publication built with Next.js and deployed through GitHub and Vercel. The production domain is https://www.himalayandispatch.com.

## Run locally

Install Node.js 20.9 or newer (a supported LTS release), then run from this directory:

```bash
npm ci
npm run dev
```

Open http://localhost:3000. Before deploying:

```bash
npm run build
npx tsc --noEmit
npm run lint
python scripts/check-site.py
```

The last check uses only Python's standard library and the generated production build. It expects the production hostname and the currently published articles. It checks canonical URLs, metadata, internal links, images, sitemap and robots.

## Deploy

Update the existing GitHub repository with the contents of this directory, preserving its Git history and Vercel project connection. Push to your configured production branch. In Vercel confirm that `NEXT_PUBLIC_SITE_URL` (if configured) is exactly `https://www.himalayandispatch.com` and that your apex domain redirects to your preferred www address. Inspect the deployed version before submitting it to Google Search Console.

For Cloudflare Pages deployment and safe DNS migration, see [CLOUDFLARE-MIGRATION.md](CLOUDFLARE-MIGRATION.md).

## Add articles

The article modules are in `lib/`. Register each new article in `lib/articles.ts`; choose an existing category and a unique slug, use an accurate ISO date, and include sourced original writing, a relevant image, descriptive alt text and licence information. Add curated related articles in the same central file. Existing slugs are preserved so existing inbound links continue to work.

Article images are locally hosted WebP assets. Use only photographs and graphics for which you have verified permission, and update `lib/image-credits.ts`, `IMAGE-COPYRIGHT-REGISTER.csv` and `IMAGE-LICENSING.md`. Original photo captions and credit links are displayed next to editorial photos; the AI-generated decorative homepage background has no visible caption.

## Publication checklist

- Confirm the contact address in `lib/site.ts` is monitored.
- Verify historical and current facts against the article sources; distinguish reported allegations and developing accounts.
- After deployment, submit `https://www.himalayandispatch.com/sitemap.xml` in Google Search Console. Inspect the home page and representative article URLs and test structured data in Google's Rich Results Test. Sitemap submission does not guarantee indexing.
- Check pages on desktop and mobile, including keyboard navigation, photo credit links and horizontal table scrolling.
- The project does not contain analytics, advertising scripts or an ads.txt publisher record. When applying for AdSense, follow Google's current site verification instructions and use only your actual publisher details. Before enabling advertisements, update privacy disclosures to reflect actual advertising and use any required consent controls. Do not insert a guessed publisher identifier or fake consent banner.
- Read Google's [AdSense eligibility requirements](https://support.google.com/adsense/answer/9724?hl=en) and [advertising privacy requirements](https://support.google.com/adsense/answer/1348695). Approval is not guaranteed by article count, structured data, or word count.
