import { siteConfig } from "@/lib/site";

export const metadata = { title: "Privacy" };

export default function PrivacyPage() {
  const email = siteConfig.contactEmail;
  return (
    <main className="shell simple-page">
      <div className="section-label">Your data</div>
      <h1>Privacy policy</h1>
      <p className="page-lead">A plain-language summary of how this website handles information.</p>
      <p><strong>Starter draft:</strong> review and update this page, ideally with legal advice, before launch and whenever you add analytics, advertising, newsletters or comments.</p>
      <h2>What we collect</h2>
      <p>This website does not currently ask for accounts, comments or form submissions, and does not set advertising cookies. Like most websites, our hosting provider may keep standard server logs (such as IP address, browser type and pages requested) for security and operations.</p>
      <h2>Third-party content</h2>
      <p>Article images are loaded from Unsplash. When your browser loads them, Unsplash can see your IP address and browser details, subject to its own privacy policy.</p>
      <h2>Analytics and cookies</h2>
      <p>No analytics are enabled at the time of writing. If we add them, we will describe what is collected and why on this page.</p>
      <h2>Contact</h2>
      {email ? (
        <p>Questions about privacy can be sent to <a href={`mailto:${email}`}>{email}</a>.</p>
      ) : (
        <p>A privacy contact address will be published here before launch.</p>
      )}
    </main>
  );
}
