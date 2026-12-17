import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Backdrop from "@/components/Backdrop";
import SmoothScroll from "@/components/SmoothScroll";
import { site } from "@/data/site";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
});
const body = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-body",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

const title = `${site.name} | ${site.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description: site.intro,
  keywords: [
    site.name,
    "full stack developer",
    "Next.js developer",
    "MERN stack",
    "PostgreSQL",
    "Prisma",
    "portfolio",
  ],
  authors: [{ name: site.name }],
  openGraph: {
    title,
    description: site.intro,
    type: "website",
    url: site.url,
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.intro,
  },
};

export const viewport: Viewport = {
  themeColor: "#0E1424",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  email: site.email,
  url: site.url,
  homeLocation: { "@type": "Place", name: site.location },
  sameAs: [site.github, ...(site.linkedin ? [site.linkedin] : [])],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Backdrop />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
