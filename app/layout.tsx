import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

import CustomCursor from "@/components/layout/CustomCursor";
import AmbientBackground from "@/components/layout/AmbientBackground";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import Preloader from "@/components/layout/Preloader";
import ScrollProgress from "@/components/layout/ScrollProgress";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  keywords: site.keywords,
  authors: [{ name: site.name }],
  creator: site.name,
  alternates: { canonical: site.url },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: "Ukasha Khan | Full Stack Laravel & Next.js Developer",
    description:
      "3+ years of experience crafting modern, secure, and blazing-fast web applications using Laravel, Next.js, and MySQL.",
    images: [
      {
        url: site.ogImage,
        width: 1200,
        height: 630,
        alt: "Ukasha Khan — Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ukasha Khan | Full Stack Laravel & Next.js Developer",
    description:
      "3+ years of experience crafting modern, secure, and blazing-fast web applications using Laravel, Next.js, and MySQL.",
    images: [site.ogImage],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAF6EF",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <a className="skip-link" href="#home">
          Skip to content
        </a>
        <Preloader />
        <ScrollProgress />
        <CustomCursor />
        <AmbientBackground />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
