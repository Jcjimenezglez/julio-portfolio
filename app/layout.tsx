import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";

import { JsonLd } from "@/components/json-ld";
import { getPortfolioUrl, getResumeUrl, profile, seo } from "@/lib/site-content";

import "./globals.css";

const body = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const portfolioUrl = getPortfolioUrl();

export const metadata: Metadata = {
  metadataBase: new URL(portfolioUrl),
  title: seo.title,
  description: seo.description,
  keywords: [
    "Product Designer",
    "UX Designer",
    "UI Designer",
    "Design Engineer",
    "UX/UI Design",
    "TypeScript",
    "React",
    "Next.js",
    "Design Systems",
    "Generative AI",
    "AI-Native Design",
    "Cursor",
    "Figma",
    "Front10",
    "WOXO",
    "Billshark",
    "Miami",
  ],
  authors: [{ name: profile.fullName }],
  creator: profile.fullName,
  alternates: {
    canonical: portfolioUrl,
  },
  openGraph: {
    title: seo.ogTitle,
    description: seo.ogDescription,
    type: "website",
    url: portfolioUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  other: {
    "resume:url": getResumeUrl(),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={body.variable}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
