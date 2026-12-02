import {
  Inter,
  Roboto,
  Montserrat,
  Poppins,
  Playfair_Display,
  Instrument_Serif,
  Merriweather,
  Bricolage_Grotesque,
  Plus_Jakarta_Sans,
  Manrope,
  Space_Grotesk,
  Work_Sans,
  PT_Serif,
  Space_Mono,
  Quicksand,
  Nunito,
  Geist,
  Geist_Mono
} from "next/font/google";

export const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
export const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
export const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });
export const roboto = Roboto({ weight: ["300", "400", "500", "700"], subsets: ["latin"], variable: "--font-roboto" });
export const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat" });
export const poppins = Poppins({ weight: ["300", "400", "500", "600", "700"], subsets: ["latin"], variable: "--font-poppins" });
export const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
export const instrumentSerif = Instrument_Serif({ weight: "400", subsets: ["latin"], variable: "--font-instrument-serif" });
export const merriweather = Merriweather({ weight: ["300", "400", "700", "900"], subsets: ["latin"], variable: "--font-merriweather" });
export const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage" });
export const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });
export const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });
export const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });
export const workSans = Work_Sans({ subsets: ["latin"], variable: "--font-work-sans" });
export const ptSerif = PT_Serif({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-pt-serif" });
export const spaceMono = Space_Mono({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-space-mono" });
export const quicksand = Quicksand({ subsets: ["latin"], variable: "--font-quicksand" });
export const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito" });
