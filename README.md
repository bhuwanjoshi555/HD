# Himalayan Dispatch

A free-to-start editorial website starter for a global mountaineering publication.

## Run locally

1. Install Node.js (LTS): https://nodejs.org/
2. Open this folder in VS Code.
3. Run:

```bash
npm install
npm run dev
```

4. Visit http://localhost:3000

## Deploy to GitHub + Vercel

1. Create a GitHub repository named `himalayan-dispatch`.
2. Upload/push this project to the repository.
3. Import the repository at https://vercel.com/new
4. Keep the detected Next.js settings and deploy.

Vercel will provide a free `*.vercel.app` address on its eligible free tier. You can connect `himalayandispatch.com` later after purchasing it.

## Add articles

Edit `lib/articles.ts`. Each article has a title, category, date (ISO format, `YYYY-MM-DD`), summary, image URL and body paragraphs. The `category` must exactly match one of the names in the `categories` list, or the article will not appear on a category page. Articles are sorted newest first automatically. The starter uses sample editorial entries: replace them with original, verified reporting before publishing.

## Important before launch

- Replace the sample articles and image URLs with content you have permission to use.
- Set `contactEmail` in `lib/site.ts` (shown on Contact, Corrections and Privacy pages) and set the `NEXT_PUBLIC_SITE_URL` environment variable in Vercel once you have your domain. Review the Privacy page text before launch.
- Verify facts, dates, summit claims, casualty figures and expedition details before publication.
- A simple favicon (`app/icon.svg`), sitemap and robots.txt are included. Replace the favicon with your own and consider adding a social sharing image.
- Set up Google Search Console and analytics.
- This starter does not include an admin dashboard or database. Articles are maintained in code for a simple, no-cost beginning.
