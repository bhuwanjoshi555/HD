import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1} className="shell simple-page">
      <h1>Page not found</h1>
      <p>The story or page may have moved. Browse our latest reporting or return to the homepage.</p>
      <p><Link href="/">Return home</Link> · <Link href="/category/fresh-dispatches">Fresh Dispatches</Link></p>
    </main>
  );
}
