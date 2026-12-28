"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type SectionLink = { label: string; href: string };

export function SectionNav({ links }: { links: SectionLink[] }) {
  const pathname = usePathname();

  return (
    <nav className="nav" aria-label="Sections">
      <div className="shell nav-shell">
        <div className="nav-inner">
          {links.map(link => (
            <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined}>
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
