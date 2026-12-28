import { pageMetadata, siteConfig } from "@/lib/site";

export const metadata = pageMetadata("/corrections", "Corrections", "How Himalayan Dispatch corrects material factual errors and updates developing expedition stories.");

export default function CorrectionsPage() {
  const email = siteConfig.contactEmail;
  return (
    <main id="main-content" tabIndex={-1} className="shell simple-page">
      <div className="section-label">Getting it right</div>
      <h1>Corrections policy</h1>
      <p className="page-lead">When we identify a factual error, we correct it.</p>
      <h2>How we correct</h2>
      <p>Verified factual errors involving names, dates, altitudes, route details, summit claims or casualty information are corrected directly in the relevant article. We review the available sources to ensure the corrected information is accurate.</p>
      <h2>Developing stories</h2>
      <p>Expedition news often changes quickly. Where early reports are updated as more information is confirmed, we will mark the article as updated.</p>
      <h2>Report an error</h2>
      {email ? (
        <p>Email <a href={`mailto:${email}`}>{email}</a> with the article title, the passage in question and, where possible, a source for the correct information.</p>
      ) : (
        <p>Our corrections email address is not available yet. Please check back soon.</p>
      )}
    </main>
  );
}
