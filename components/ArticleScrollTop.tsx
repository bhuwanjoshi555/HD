"use client";

import { useLayoutEffect } from "react";

/** Reset the viewport before painting a newly opened article. */
export function ArticleScrollTop() {
  useLayoutEffect(() => {
    // A link to a specific section should still open at that section.
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  return null;
}
