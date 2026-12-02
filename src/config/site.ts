import type { NavLink, QuickLink } from "@/types/portfolio";
import { PROFILE } from "@/data/profile";

export const SITE_CONFIG = {
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://zannatun-nayeem.vercel.app",
  shortName: "Nayeem",
  copyrightYear: 2026,
  lastModifiedIso: "2026-12-03",
  navLinks: [
    { href: "#work", label: "Projects" },
    { href: "#stack", label: "Tech Stack" },
    { href: "#experience", label: "Experience" },
    { href: "#about", label: "About" },
    { href: "#process", label: "Process" },
  ] satisfies NavLink[],
  footerQuickLinks: {
    sections: [
      { href: "#work", label: "Projects" },
      { href: "#stack", label: "Tech Stack" },
      { href: "#experience", label: "Experience" },
      { href: "#about", label: "About" },
      { href: "#process", label: "Process" },
    ] satisfies NavLink[],
    external: [
      { label: "GitHub", href: PROFILE.github, external: true },
      { label: "LinkedIn", href: PROFILE.linkedin, external: true },
      { label: "Khamari Agro", href: "https://khamariagro.com/", external: true },
      { label: "Axvoro BD", href: "https://axvorobd.com/", external: true },
      { label: "Scale Ranker", href: "https://scaleranker.com/", external: true },
      { label: "Olynex", href: "https://olynex.com/", external: true },
      { label: "Email", href: `mailto:${PROFILE.email}`, external: false },
    ] satisfies QuickLink[],
  },
} as const;

export function getPersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_CONFIG.url}/#person`,
        name: PROFILE.name,
        jobTitle: PROFILE.title,
        description: PROFILE.tagline,
        url: SITE_CONFIG.url,
        image: `${SITE_CONFIG.url}${PROFILE.aboutPortraitSrc}`,
        email: `mailto:${PROFILE.email}`,
        telephone: PROFILE.phone,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bogura",
          addressCountry: "BD",
        },
        worksFor: {
          "@type": "Organization",
          name: "Olynex LLC",
          url: "https://olynex.com/",
        },
        sameAs: [PROFILE.github, PROFILE.linkedin],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_CONFIG.url}/#website`,
        url: SITE_CONFIG.url,
        name: `${PROFILE.name} — ${PROFILE.title}`,
        description: PROFILE.tagline,
        publisher: {
          "@id": `${SITE_CONFIG.url}/#person`,
        },
      },
    ],
  };
}
