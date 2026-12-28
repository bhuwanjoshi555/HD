import Link from "next/link";
import { categories, slugify } from "@/lib/articles";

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
          <img className="brand-logo" src="/images/logo.png" alt="Himalayan Dispatch" width={900} height={440} />
          <span className="brand-tagline">The world of mountaineering, reported.</span>
        </Link>
        <Link href="/about" className="about-link">ABOUT THE PUBLICATION <span aria-hidden="true">↗</span></Link>
      </header>
      <nav className="nav" aria-label="Sections">
        <div className="shell nav-inner">
          <Link href="/">Home</Link>
          {categories.map((category) => (
            <Link key={category} href={`/category/${slugify(category)}`}>{category}</Link>
          ))}
        </div>
      </nav>
    </>
  );
}
