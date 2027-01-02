import Link from "next/link";
import { pageMetadata, siteConfig } from "@/lib/site";

export const metadata = pageMetadata(
  "/terms",
  "Terms & Disclaimer",
  "Terms of use, copyright and mountain safety disclaimer for Himalayan Dispatch."
);

export default function TermsPage() {
  return (
    <main id="main-content" tabIndex={-1} className="shell simple-page">
      <div className="section-label">Website terms</div>
      <h1>Terms of use &amp; disclaimer</h1>
      <p className="page-lead">These terms explain how you may use Himalayan Dispatch and its published content.</p>
      <p>Last updated: 2 January 2027.</p>

      <h2>Editorial content</h2>
      <p>Himalayan Dispatch publishes news, historical accounts, analysis and illustrations about mountaineering and mountain exploration. We aim to report accurately, but information may change or contain errors or omissions. Developing stories reflect the information available at the time of publication or update. See our <Link href="/editorial-policy">editorial policy</Link> and <Link href="/corrections">corrections policy</Link> for more information.</p>

      <h2>Mountain safety disclaimer</h2>
      <p>Our articles, maps, route illustrations, expedition updates and altitude figures are for editorial and educational purposes. They are not navigation tools, avalanche forecasts, safety instructions or professional mountaineering advice. Conditions in the mountains can change rapidly. Before making travel or climbing decisions, consult current official advisories, appropriate maps and qualified local professionals. Do not rely on our articles alone to assess whether a route or activity is safe.</p>

      <h2>Copyright and use of content</h2>
      <p>You may read, share links to and cite our articles. Unless otherwise indicated, original text, illustrations and website branding are protected by copyright. Please obtain permission before republishing or commercially reusing material for which Himalayan Dispatch holds the rights, except where the law or an applicable licence permits such use.</p>
      <p>Third-party photographs, archival material and embedded media remain subject to their respective owners’ rights or stated licences. Where an image has a Creative Commons or other reuse licence, follow the attribution and other conditions linked in its credit. Public-domain material remains available under its applicable status. Nothing in these terms restricts rights granted by a third-party licence or by law.</p>

      <h2>External links and embedded media</h2>
      <p>Articles may link to expedition trackers, official publications and other external websites or include third-party media. Himalayan Dispatch does not control the availability, accuracy or practices of those services. Their own terms and privacy policies may apply. Our <Link href="/privacy">privacy policy</Link> explains the privacy considerations associated with using this website.</p>

      <h2>Responsible use</h2>
      <p>Please use the website lawfully and respectfully. Do not attempt to disrupt its operation, gain unauthorised access, impersonate the publication or misrepresent its content.</p>

      <h2>Availability and liability</h2>
      <p>We provide this website for general information and do not guarantee that it will always be available, complete or error-free. To the extent permitted by applicable law, Himalayan Dispatch is not responsible for losses resulting from reliance on its content or use of external services. Nothing in these terms excludes responsibility or rights that cannot lawfully be excluded.</p>

      <h2>Changes to these terms</h2>
      <p>We may update these terms as the publication develops. The latest version will be available on this page.</p>

      <h2>Contact</h2>
      <p>For questions about these terms, content permissions or reporting a concern, {siteConfig.contactEmail ? <>email <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a> or </> : null}visit our <Link href="/contact">contact page</Link>.</p>
    </main>
  );
}
