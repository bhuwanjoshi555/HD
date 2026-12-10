import Link from "next/link";

export const metadata = { title: "Editorial Policy" };

export default function EditorialPolicyPage() {
  return (
    <main className="shell simple-page">
      <div className="section-label">Our standards</div>
      <h1>Editorial policy</h1>
      <p className="page-lead">Accuracy, attribution and responsibility matter in mountain reporting.</p>
      <h2>Verification</h2>
      <p>We will seek confirmation from expedition teams, official sources and credible reporting before presenting developing information as fact.</p>
      <h2>Attribution</h2>
      <p>We will identify sources, link to original statements where possible and distinguish firsthand reporting from information gathered elsewhere.</p>
      <h2>Corrections</h2>
      <p>Material errors are corrected transparently. See our <Link href="/corrections">corrections policy</Link> for how to report one.</p>
      <h2>Safety and tragedy</h2>
      <p>Reports involving accidents, injuries or deaths should be handled with care, respect for affected people and restraint around unverified details.</p>
    </main>
  );
}
