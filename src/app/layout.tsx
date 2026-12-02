import type { Metadata } from "next";
import "./globals.css";
import {
  inter,
  geist,
  geistMono,
  roboto,
  montserrat,
  poppins,
  playfair,
  instrumentSerif,
  merriweather,
  bricolage,
  jakarta,
  manrope,
  spaceGrotesk,
  workSans,
  ptSerif,
  spaceMono,
  quicksand,
  nunito
} from "@/lib/fonts";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "MD Zannatun Nayeem — Full Stack Developer",
  description: "Full stack web developer specializing in modern JavaScript, Next.js, React, Node.js, and high-performance web applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body
        className={cn(
          "h-full bg-black text-white antialiased overflow-x-hidden",
          inter.variable,
          geist.variable,
          geistMono.variable,
          roboto.variable,
          montserrat.variable,
          poppins.variable,
          playfair.variable,
          instrumentSerif.variable,
          merriweather.variable,
          bricolage.variable,
          jakarta.variable,
          manrope.variable,
          spaceGrotesk.variable,
          workSans.variable,
          ptSerif.variable,
          spaceMono.variable,
          quicksand.variable,
          nunito.variable
        )}
      >
        {children}
      </body>
    </html>
  );
}
