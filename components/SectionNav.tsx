"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

type SectionLink = { label: string; href: string };

export function SectionNav({ links }: { links: SectionLink[] }) {
  const pathname = usePathname();
  const trackRef = useRef<HTMLDivElement>(null);
  const [scroll, setScroll] = useState({ left: false, right: false });

  const updateControls = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = Math.max(0, track.scrollWidth - track.clientWidth);
    const left = track.scrollLeft > 2;
    const right = track.scrollLeft < max - 2;
    setScroll(previous => previous.left === left && previous.right === right ? previous : { left, right });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let disposed = false;
    // Recheck after fonts load and whenever the viewport or the links resize.
    const observer = new ResizeObserver(updateControls);
    observer.observe(track);
    Array.from(track.children).forEach(child => observer.observe(child));
    track.addEventListener("scroll", updateControls, { passive: true });
    const frame = requestAnimationFrame(updateControls);
    document.fonts.ready.then(() => { if (!disposed) updateControls(); });
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      track.removeEventListener("scroll", updateControls);
    };
  }, [updateControls]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const track = trackRef.current;
      const current = track?.querySelector<HTMLElement>('[aria-current="page"]');
      if (!track || !current) return;
      const visible = track.getBoundingClientRect();
      const active = current.getBoundingClientRect();
      // Only scroll the menu, never the page, when visiting a category directly.
      if (active.left < visible.left + 6) {
        track.scrollLeft += active.left - visible.left - 8;
      } else if (active.right > visible.right - 6) {
        track.scrollLeft += active.right - visible.right + 8;
      }
      updateControls();
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, updateControls]);

  function move(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({
      left: direction * Math.max(120, Math.round(track.clientWidth * 0.76)),
      behavior: reducedMotion ? "instant" : "smooth"
    });
  }

  const hasOverflow = scroll.left || scroll.right;

  return (
    <nav className="nav" aria-label="Sections">
      <div className="shell nav-shell" data-overflow={hasOverflow}>
        <button type="button" className="nav-arrow nav-arrow-prev" aria-label="Scroll sections left"
          aria-controls="section-nav-track" disabled={!scroll.left} onClick={() => move(-1)}>
          <span aria-hidden="true">‹</span>
        </button>
        <div id="section-nav-track" className="nav-inner" ref={trackRef}>
          {links.map(link => (
            <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined}>
              {link.label}
            </Link>
          ))}
        </div>
        <button type="button" className="nav-arrow nav-arrow-next" aria-label="Scroll sections right"
          aria-controls="section-nav-track" disabled={!scroll.right} onClick={() => move(1)}>
          <span aria-hidden="true">›</span>
        </button>
      </div>
    </nav>
  );
}
