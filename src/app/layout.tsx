import type { Metadata, Viewport } from "next";
import "./globals.css";
import { geist, geistMono } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import { PROFILE } from "@/data";
import { SITE_CONFIG, getPersonJsonLd } from "@/config/site";

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${PROFILE.name} — ${PROFILE.title}`,
    template: `%s | ${PROFILE.name}`,
  },
  description:
    "Full-Stack Software Engineer specializing in scalable SaaS, multi-tenant ERP architectures, high-conversion e-commerce platforms, AI visual search, and Figma/Adobe/Canva plugins.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "MD Zannatun Nayeem",
    "Full Stack Software Engineer",
    "Next.js 16",
    "NestJS",
    "TypeScript",
    "Biznex ERP",
    "MockupHive",
    "Iconiex",
    "Khamari Agro",
    "Axvoro BD",
    "Scale Ranker",
    "Olynex",
  ],
  openGraph: {
    title: `${PROFILE.name} — ${PROFILE.title}`,
    description: PROFILE.tagline,
    url: "/",
    siteName: `${PROFILE.name} Portfolio`,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: PROFILE.aboutPortraitSrc,
        width: 853,
        height: 1024,
        alt: PROFILE.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ${PROFILE.title}`,
    description: PROFILE.tagline,
    images: [PROFILE.aboutPortraitSrc],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = getPersonJsonLd();

  return (
    <html lang="en" className="h-full scroll-smooth dark">
      <body
        className={cn(
          "h-full bg-black text-white antialiased overflow-x-hidden selection:bg-emerald-500/30 selection:text-emerald-200",
          geist.variable,
          geistMono.variable
        )}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
