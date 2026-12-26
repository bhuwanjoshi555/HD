import Link from "next/link";
import { siteConfig } from "@/lib/site";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  const email = siteConfig.contactEmail;
  return (
    <main className="shell simple-page">
      <div className="section-label">Get in touch</div>
      <h1>Contact the newsroom</h1>
      <p className="page-lead">Have an expedition update, correction, story idea or interview proposal?</p>
      {email ? (
        <p>Write to us at <a href={`mailto:${email}`}>{email}</a>. For expedition updates, include the team name, the peak or route, and a way for us to verify the information. For corrections, see our <Link href="/corrections">corrections policy</Link>.</p>
      ) : (
        <p>Our editorial email address is not available yet. Please check back soon.</p>
      )}
    </main>
  );
}
