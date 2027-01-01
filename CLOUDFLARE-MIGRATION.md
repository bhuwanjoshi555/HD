# Himalayan Dispatch: Cloudflare Pages migration

This project supports both the existing Vercel deployment and a static Cloudflare Pages build. No domain, GitHub or hosting account has been changed by this preparation.

## Deploy before changing DNS

1. Commit the updated source files to your existing GitHub repository (keep its history). Do not remove your Vercel project or domain attachment.
2. In Cloudflare dashboard > Workers & Pages > Create application > Pages, import that repository.
3. Set the production branch to the branch you actually publish from, normally main.
4. Choose Next.js (Static HTML Export), build command `npm run build`, output directory `out`, and project root (the folder containing package.json).
5. Set build environment variables `HD_STATIC_EXPORT=1`, `NODE_VERSION=22` and `NEXT_PUBLIC_SITE_URL=https://www.himalayandispatch.com`. Do not set HD_STATIC_EXPORT in Vercel.
6. Deploy. Test the generated pages.dev hostname, including articles, mobile navigation, images, sitemap.xml, robots.txt, and a nonexistent path (404). The old /category/summit-classics URL should return a permanent redirect.

Local static build: `HD_STATIC_EXPORT=1 npm run build` (PowerShell: `$env:HD_STATIC_EXPORT="1"; npm run build`). Run `python scripts/check-site.py --export` afterwards. The default build remains the Vercel-compatible Next.js configuration.

## Switch DNS in two stages

1. Save all existing GoDaddy DNS records and nameservers, including mail records and Google verification TXT records. If DNS is already on Cloudflare, skip the nameserver transfer.
2. Onboard himalayandispatch.com to Cloudflare's Free plan and verify that its imported DNS records match the originals. Keep the existing apex and www Vercel records temporarily, with DNS-only mode. Keep mail records unchanged.
3. If DNSSEC is active at GoDaddy, disable it and allow the old DS record to expire before changing nameservers. Enter exactly the two Cloudflare-assigned nameservers at GoDaddy. Wait for the Cloudflare zone to become Active; verify the live website and any mail still work on the old Vercel destination.
4. In your deployed Pages project's Custom domains, connect www.himalayandispatch.com and follow the DNS record instructions, replacing the old conflicting www record only at this stage. Check its Active status and valid HTTPS. Do not detach the Vercel domain yet. Connect the apex domain to Pages too, replacing the conflicting apex record when prompted.
5. Create a Cloudflare redirect from the bare domain to www. Under Rules > Redirect Rules use the wildcard source `http*://himalayandispatch.com/*`, target `https://www.himalayandispatch.com/${2}`, status 301, preserve query string. Both domains must be active with HTTPS and the source DNS record proxied for this rule.
6. Verify both versions of the domain, old article URLs, sitemap, robots, 404, Google verification and any mail. Redirect the pages.dev production hostname to the canonical www hostname using Cloudflare's Bulk Redirects with subpath and query preservation.
7. Keep Vercel attached and running for at least 48 hours after successful switchover. If trouble occurs, remove the new custom domain / disable conflicting redirect rules as needed and restore the recorded Vercel DNS records (DNS-only). Once DNS and HTTPS are stable everywhere, disconnect the old Vercel deployment. Re-enable DNSSEC if desired with Cloudflare's instructions.

The plan minimizes downtime, but DNS caching and SSL issuance can cause temporary failures, so verify each stage. No registrar transfer is necessary.

Official references:
- https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/
- https://developers.cloudflare.com/pages/get-started/git-integration/
- https://developers.cloudflare.com/fundamentals/manage-domains/add-site/
- https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/
- https://developers.cloudflare.com/pages/configuration/custom-domains/
- https://developers.cloudflare.com/rules/url-forwarding/examples/redirect-root-to-www/
- https://developers.cloudflare.com/pages/how-to/redirect-to-custom-domain/
