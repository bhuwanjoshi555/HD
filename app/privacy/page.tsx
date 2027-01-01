import { pageMetadata, siteConfig } from "@/lib/site";

export const metadata = pageMetadata("/privacy", "Privacy", "How Himalayan Dispatch handles hosting logs, email correspondence, locally hosted images, external links, social media embeds and cookies.");

export default function PrivacyPage() {
  const email = siteConfig.contactEmail;
  return (
    <main id="main-content" tabIndex={-1} className="shell simple-page">
      <div className="section-label">Your data</div>
      <h1>Privacy policy</h1>
      <p className="page-lead">A plain-language summary of how this website handles information.</p>
      <h2>What we collect</h2>
      <p>This website does not currently ask for accounts, comments or form submissions, and does not set advertising cookies. Like most websites, our hosting provider may keep standard server logs (such as IP address, browser type and pages requested) for security and operations.</p>
      <h2>Third-party content</h2>
      <p>The website serves its editorial photographs and illustrations locally, including credited photographs licensed for reuse. Our pages link to external sources and image licence records. If you follow one of those links, the external site handles your visit according to its own privacy practices.</p>
      <p>Some articles display official Instagram posts or Reels using Instagram’s embed service. Loading an embedded post connects your browser to Instagram (Meta), which may receive your IP address, browser information and the referring page, and may use cookies or similar technologies. See <a href="https://privacycenter.instagram.com/policy/">Meta’s privacy policy</a> for details. Embedded content is hosted by Instagram, not by this website.</p>
      <h2>Analytics and cookies</h2>
      <p>This website does not currently run its own advertising or analytics scripts. Third-party embeds may use their own cookies or similar technologies. If we introduce advertising or analytics, we will update this policy to describe the providers and relevant data use and implement applicable consent controls before enabling them.</p>
      <h2>Email correspondence</h2>
      <p>If you email us, we receive the address and information you choose to share. We use that information to respond to messages, review editorial submissions and investigate corrections. Please do not send unnecessary sensitive personal information.</p>
      <h2>Contact</h2>
      {email ? (
        <p>Questions about privacy can be sent to <a href={`mailto:${email}`}>{email}</a>.</p>
      ) : (
        <p>Our privacy contact address is not available yet. Please check back soon.</p>
      )}
    </main>
  );
}
