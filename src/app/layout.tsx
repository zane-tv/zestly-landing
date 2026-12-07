import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter, JetBrains_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { LanguageProvider } from "@/components/LanguageProvider";
import { LINKS } from "@/lib/i18n";
import "./globals.css";

const displayFont = Cormorant_Garamond({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400"],
  variable: "--font-display",
  display: "swap",
});

const sansFont = Inter({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500"],
  variable: "--font-sans",
  display: "swap",
});

const monoFont = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://zestly-landing.vercel.app",
  ),
  title: {
    default: "Zestly v1.2 — Private Screen, Live Video Voice & Full-Page AI Translator",
    template: "%s — Zestly",
  },
  description:
    "Privacy-first browser extension by Zane Dev combining on-device Screen & Manga OCR, Live Video Subtitles, Real-Time Voice Dubbing, Full-Page AI Translation, and AI Side Panel.",
  keywords: [
    "Zestly",
    "OCR browser extension",
    "manga OCR",
    "live video subtitle translator",
    "voice translation extension",
    "Chrome Web Store translator",
    "local AI translator",
  ],
  authors: [{ name: "Zane Dev", url: LINKS.githubAuthor }],
  creator: "Zane Dev",
  openGraph: {
    type: "website",
    title: "Zestly v1.2 — Private Screen, Live Video Voice & Full-Page AI Translator",
    description:
      "Translate every screen, voice, and video frame privately on your device in Chrome, Brave, and Edge.",
    siteName: "Zestly",
    images: [
      {
        url: "/media/zestly-demo-poster.jpg",
        width: 1280,
        height: 720,
        alt: "Zestly real-time voice translation and Frosted Glass UI overlay",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zestly v1.2 — Private Screen, Live Video Voice & Full-Page AI Translator",
    description:
      "On-device Screen & Manga OCR, Live Video Subtitles, 0.00s-lag Voice Translation, and AI Side Panel.",
    images: ["/media/zestly-demo-poster.jpg"],
  },
  icons: {
    icon: [
      { url: "/images/zestly-logo.svg", type: "image/svg+xml" },
      { url: "/images/zestly-icon-128.png", sizes: "128x128", type: "image/png" },
    ],
    apple: "/images/zestly-icon-128.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#0f0d0d",
  colorScheme: "dark",
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Zestly",
  softwareVersion: "1.2",
  applicationCategory: "BrowserApplication",
  operatingSystem: "Chrome, Brave, Edge",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  author: {
    "@type": "Person",
    name: "Zane Dev",
    url: LINKS.githubAuthor,
  },
  downloadUrl: LINKS.chromeWebStore,
  description:
    "All-in-one privacy-first browser extension for on-device Screen & Manga reading, Live Video Subtitles, Real-Time Voice Translation & Dubbing, Full-Page AI Translation, and AI Side Panel.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${sansFont.variable} ${monoFont.variable}`}
    >
      <body className="min-h-screen bg-[#0f0d0d] text-white antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
