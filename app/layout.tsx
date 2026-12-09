import type { Metadata } from "next";
import "./globals.css";
import { siteUrl } from "./site";

const card = {
  url: new URL("/work-media/stefan-saladino.jpg", process.env.CF_PAGES_URL || siteUrl),
  width: 1200,
  height: 630,
  alt: "Stefan Saladino, full-stack developer, beside a curled strip of film showing his projects",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Stefan Saladino — Full-Stack Developer", template: "%s | Stefan Saladino" },
  description:
    "Portfolio of Stefan Saladino, a full-stack developer building websites, web applications and the systems behind them.",
  keywords: [
    "Stefan Saladino",
    "full-stack developer",
    "React developer",
    "TypeScript developer",
    "Ontario web developer",
    "Boomer Automation",
  ],
  authors: [{ name: "Stefan Saladino" }],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Stefan Saladino — Full-Stack Developer",
    description: "Websites, web applications and full-stack systems built by Stefan Saladino.",
    url: "/",
    siteName: "Stefan Saladino — Full-Stack Developer",
    type: "website",
    images: [card],
  },
  twitter: {
    card: "summary_large_image",
    images: [card],
    title: "Stefan Saladino — Full-Stack Developer",
    description: "Websites, web applications and full-stack systems built by Stefan Saladino.",
  },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  other: { "theme-color": "#101010" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Stefan Saladino",
    jobTitle: "Full-Stack Software Developer",
    url: siteUrl,
    homeLocation: { "@type": "Place", name: "Maple, Ontario, Canada" },
    sameAs: [
      "https://github.com/StefanSaladino",
      "https://www.linkedin.com/in/stefan-saladino-32101a1a4",
      "https://boomerautomation.com",
    ],
    worksFor: {
      "@type": "Organization",
      name: "Boomer Automation",
      url: "https://boomerautomation.com",
    },
  };

  return (
    <html lang="en">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
