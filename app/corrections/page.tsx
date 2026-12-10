import { siteConfig } from "@/lib/site";

export const metadata = { title: "Corrections" };

export default function CorrectionsPage() {
  const email = siteConfig.contactEmail;
  return (
    <main className="shell simple-page">
      <div className="section-label">Getting it right</div>
      <h1>Corrections policy</h1>
      <p className="page-lead">When we get something wrong, we say so plainly and fix it.</p>
      <h2>How we correct</h2>
      <p>Material errors of fact — names, dates, altitudes, route details, summit claims or casualty information — are corrected in the article. Significant corrections are noted at the foot of the article with the date of the change and a short description of what was wrong.</p>
      <h2>Developing stories</h2>
      <p>Expedition news often changes quickly. Where early reports are updated as more information is confirmed, we will mark the article as updated.</p>
      <h2>Report an error</h2>
      {email ? (
        <p>Email <a href={`mailto:${email}`}>{email}</a> with the article title, the passage in question and, where possible, a source for the correct information.</p>
      ) : (
        <p>A corrections email address will be published here before launch. Set <code>contactEmail</code> in <code>lib/site.ts</code> to display it.</p>
      )}
    </main>
  );
}
