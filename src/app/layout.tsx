import type { Metadata } from "next";
import "./globals.css";
import { geist, geistMono } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import { PROFILE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `${PROFILE.name} — ${PROFILE.title}`,
  description:
    "Full-Stack Software Engineer specializing in scalable SaaS, multi-tenant ERP architectures, high-conversion e-commerce platforms, AI visual search, and Figma/Adobe/Canva plugins.",
  openGraph: {
    title: `${PROFILE.name} — ${PROFILE.title}`,
    description: PROFILE.tagline,
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth dark">
      <body
        className={cn(
          "h-full bg-black text-white antialiased overflow-x-hidden selection:bg-emerald-500/30 selection:text-emerald-200",
          geist.variable,
          geistMono.variable
        )}
      >
        {children}
      </body>
    </html>
  );
}
