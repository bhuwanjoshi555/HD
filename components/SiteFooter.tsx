import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="shell footer-grid">
        <div>
          <div className="footer-brand">HIMALAYAN DISPATCH</div>
          <p>Independent stories from the world’s mountains.</p>
        </div>
        <div className="footer-links">
          <Link href="/about">About</Link>
          <Link href="/editorial-policy">Editorial Policy</Link>
          <Link href="/corrections">Corrections</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div className="copyright">© {new Date().getFullYear()} Himalayan Dispatch</div>
      </div>
    </footer>
  );
}
