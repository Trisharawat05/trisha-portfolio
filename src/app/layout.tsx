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
  themeColor: "#080B16",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  title:
    "TRISHA.DEV | Web Development, Python Data Analysis, Resumes & Canva Design",
  description:
    "TRISHA.DEV — Freelance studio offering four specialized services: Full Stack Web Development, Python Data Analysis, Resume & CV Writing, and Social Media & Canva Design.",
  keywords: [
    "TRISHA.DEV",
    "Full Stack Web Development",
    "Python Data Analysis",
    "Resume and CV Writing",
    "Social Media and Canva Design",
    "Fiverr Freelancer",
  ],
  authors: [{ name: "Trisha Rawat" }],
  openGraph: {
    type: "website",
    title: "TRISHA.DEV | Four Specialized Freelance Services",
    description:
      "Full Stack Web Development, Python Data Analysis, Resume & CV Writing, and Social Media & Canva Design under one cohesive brand.",
    siteName: "TRISHA.DEV",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "TRISHA.DEV | Technology & Creative Freelancer",
    description:
      "Full Stack Web Development, Python Data Analysis, Resume & CV Writing, and Social Media & Canva Design.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE_CONFIG.brand,
  description: SITE_CONFIG.tagline,
  email: SITE_CONFIG.links.emailDisplay,
  sameAs: [
    SITE_CONFIG.links.fiverr,
    SITE_CONFIG.links.linkedin,
    SITE_CONFIG.links.github,
  ],
  serviceType: SERVICES.map((s) => s.title),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#080B16] text-[#F8FAFC] selection:bg-violet-500/30">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:border focus:border-sky-400 focus:bg-[#101528] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#F8FAFC] focus:shadow-lg"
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
