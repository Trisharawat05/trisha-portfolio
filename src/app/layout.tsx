import type { Metadata, Viewport } from "next";
import {
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import { SERVICES, SITE_CONFIG } from "@/data/portfolio";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#09090B" },
    { media: "(prefers-color-scheme: light)", color: "#FAFAFA" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.portfolioUrl),
  alternates: {
    canonical: "/",
  },
  title: {
    default: `${SITE_CONFIG.name} — Freelance React, Next.js, Python & AI/ML Developer`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description:
    "Trisha Rawat — Freelance React & Next.js Developer, Python Developer, AI/ML Developer, and Data Analysis Developer for startups and businesses worldwide.",
  keywords: [
    "Freelance React Developer",
    "Next.js Developer",
    "Python Developer",
    "AI/ML Developer",
    "Data Analysis Developer",
    "Website Developer for Startups",
    "Trisha Rawat",
    "TRISHA.DEV",
  ],
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.portfolioUrl }],
  openGraph: {
    type: "website",
    url: SITE_CONFIG.portfolioUrl,
    title: `${SITE_CONFIG.name} | Turning Ideas Into Digital Products That Work`,
    description:
      "Freelance React, Next.js, Python, AI/ML, and Data Analysis developer helping startups and businesses build websites, automation, and intelligent tools.",
    siteName: SITE_CONFIG.brand,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.designation}`,
    description:
      "Freelance React, Next.js, Python, AI/ML, and Data Analysis developer available for direct remote collaborations.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_CONFIG.name,
  alternateName: SITE_CONFIG.brand,
  jobTitle: SITE_CONFIG.designation,
  description: SITE_CONFIG.tagline,
  url: SITE_CONFIG.portfolioUrl,
  email: SITE_CONFIG.links.emailDisplay,
  address: {
    "@type": "PostalAddress",
    addressCountry: "IN",
  },
  sameAs: [SITE_CONFIG.links.github, SITE_CONFIG.links.linkedin],
  knowsAbout: SERVICES.map((service) => service.title),
};

/** Applies saved or preferred color theme synchronously before hydration to avoid flash. */
const THEME_INIT_SCRIPT = `
(() => {
  try {
    const stored = localStorage.getItem('trisha-theme');
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    const isDark = stored ? stored === 'dark' : !prefersLight;
    document.documentElement.classList.toggle('dark', isDark);
  } catch {
    document.documentElement.classList.add('dark');
  }
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--bg-primary)] text-[var(--text-main)]">
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:border focus:border-[var(--accent)] focus:bg-[var(--bg-card)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--text-main)] focus:shadow-lg"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
        {children}
      </body>
    </html>
  );
}
