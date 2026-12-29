import Link from "next/link";
import { pageMetadata } from "@/lib/site";
export const metadata = pageMetadata("/about", "About", "Learn about Himalayan Dispatch, its founder, editorial approach and the publication’s coverage of mountaineering.");

export default function AboutPage() {
  return (
    <main id="main-content" tabIndex={-1} className="shell simple-page">
      <div className="section-label">Who we are</div>
      <h1>About Himalayan Dispatch</h1>
      <p className="page-lead">The world of mountaineering, reported.</p>
      <p>Himalayan Dispatch is being built as an independent publication dedicated to mountaineering, expeditions, first ascents, climbing history and the people who explore the world’s high places.</p>
      <p>Our editorial ambition is global, with a deep respect for the Himalayas and the communities, knowledge and history connected to mountain regions.</p>
      <p><strong>Editorial commitment:</strong> We aim to distinguish confirmed facts from developing reports, attribute information clearly and correct material errors transparently.</p>
      <h2 id="editorial-desk">Himalayan Dispatch Desk</h2>
      <p>The desk byline identifies articles published by Himalayan Dispatch. Features draw on linked reporting, expedition accounts and historical records. A story based on published sources should not be mistaken for eyewitness reporting. Read our <Link href="/editorial-policy">editorial policy</Link> or <Link href="/contact">contact us</Link> with additional information.</p>
      <h2>About me</h2>
      <p>I’m Bhuwan Joshi, a mountaineer from Pithoragarh, Uttarakhand. I love exploring the Himalayas, and Himalayan Dispatch is where I share the stories of these mountains and the people who climb them.</p>
    </main>
  );
}
