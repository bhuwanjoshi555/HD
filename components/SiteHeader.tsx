import Link from "next/link";
import Image from "next/image";
import { categories, slugify } from "@/lib/articles";
import { SectionNav } from "@/components/SectionNav";

export function SiteHeader() {
  return (
    <>
      <div className="topbar">
        <div className="shell topbar-inner">
          <span>Independent mountaineering journalism</span>
          <span className="topbar-right">Expeditions · Peaks · Exploration</span>
        </div>
      </div>
      <header className="masthead shell">
        <Link href="/" className="brand" aria-label="Himalayan Dispatch home">
          <Image unoptimized className="brand-logo" src="/images/logo.png" alt="Himalayan Dispatch" width={900} height={440} loading="eager" />
          <span className="brand-tagline">The world of mountaineering, reported.</span>
        </Link>
        <Link href="/about" className="about-link">ABOUT THE PUBLICATION <span aria-hidden="true">↗</span></Link>
      </header>
      <SectionNav links={[
        { label: "Home", href: "/" },
        ...categories.map(category => ({ label: category, href: `/category/${slugify(category)}` }))
      ]} />
    </>
  );
}
