"use client";

import Script from "next/script";

type InstagramWindow = Window & {
  instgrm?: { Embeds?: { process: () => void } };
};

export function InstagramEmbed({ permalink, account }: { permalink: string; account: string }) {
  // Instagram's own embed script creates and resizes the captioned post.
  // onReady also runs on client-side navigation when the script is already loaded.
  const processEmbeds = () => {
    (window as InstagramWindow).instgrm?.Embeds?.process();
  };

  return (
    <div className="article-instagram" aria-label={`Instagram post by @${account}`}>
      <blockquote
        className="instagram-media"
        data-instgrm-permalink={permalink}
        data-instgrm-captioned=""
        data-instgrm-version="14"
      >
        <a href={permalink}>View this post on Instagram</a>
        <p>A post shared by @{account}</p>
      </blockquote>
      <Script
        id="instagram-embed-script"
        src="https://www.instagram.com/embed.js"
        strategy="afterInteractive"
        onReady={processEmbeds}
      />
    </div>
  );
}
