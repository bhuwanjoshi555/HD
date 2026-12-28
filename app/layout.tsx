import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { siteConfig } from "@/lib/site";

const sans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap"
});

const serif = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Himalayan Dispatch | Mountaineering News & Expeditions",
    template: "%s | Himalayan Dispatch"
  },
  description: siteConfig.description,
  openGraph: {
    siteName: siteConfig.name,
    title: "Himalayan Dispatch",
    description: "The world of mountaineering, reported.",
    type: "website",
    images: [siteConfig.socialImage]
  },
  twitter: {
    card: "summary_large_image",
    title: "Himalayan Dispatch",
    description: "The world of mountaineering, reported.",
    images: [siteConfig.socialImage.url]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
