import type { Metadata, Viewport } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import { SkipToContent } from "@/components/SkipToContent";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CookieConsent } from "@/components/CookieConsent";
import { SITE_METADATA } from "@/data/content";

const serifFont = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-serif",
  weight: ["600", "700", "800"],
});

const sansFont = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

const siteUrl = process.env.SITE_URL || "http://localhost:3000";

export const viewport: Viewport = {
  themeColor: "#102C46",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Aspiring Mariners | Merchant Navy Career Guidance & Admission Assistance",
  description:
    "Personalised guidance for students exploring Merchant Navy education and career pathways across Tamil Nadu, Kerala, Karnataka, Andhra Pradesh, and Telangana. Understand DNS, B.Sc. Nautical Science, and B.Tech Marine Engineering routes.",
  keywords: [
    "Merchant Navy Guidance",
    "DNS sponsorship guidance",
    "B.Sc Nautical Science admission",
    "B.Tech Marine Engineering guidance",
    "IMU-CET preparation",
    "Merchant Navy South India",
    "Maritime career counselling",
  ],
  authors: [{ name: "Aspiring Mariners" }],
  creator: "Aspiring Mariners",
  publisher: "Aspiring Mariners",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    title: "Aspiring Mariners | Merchant Navy Career Guidance",
    description:
      "Navigate Your Future. Build Your Career at Sea. Personalised Merchant Navy education and sponsorship guidance for students and parents.",
    siteName: "Aspiring Mariners",
    images: [
      {
        url: `${siteUrl}/assets/logo.svg`,
        width: 320,
        height: 64,
        alt: "Aspiring Mariners Brand Logo",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Aspiring Mariners | Merchant Navy Guidance",
    description:
      "Personalised guidance for students exploring Merchant Navy education and career pathways.",
    images: [`${siteUrl}/assets/logo.svg`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: SITE_METADATA.brandName,
    description: SITE_METADATA.tagline,
    url: siteUrl,
    logo: `${siteUrl}/assets/logo.svg`,
    areaServed: [
      { "@type": "AdministrativeArea", name: "Tamil Nadu" },
      { "@type": "AdministrativeArea", name: "Kerala" },
      { "@type": "AdministrativeArea", name: "Karnataka" },
      { "@type": "AdministrativeArea", name: "Andhra Pradesh" },
      { "@type": "AdministrativeArea", name: "Telangana" },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "admissions guidance",
      availableLanguage: ["English", "Tamil", "Malayalam", "Telugu", "Kannada", "Hindi"],
    },
  };

  const lowEndDetectionScript = `
    (function() {
      try {
        var isLowEnd = false;
        var isSaveData = false;
        if (navigator.deviceMemory && navigator.deviceMemory <= 3) isLowEnd = true;
        if (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) isLowEnd = true;
        if (navigator.connection) {
          if (navigator.connection.saveData === true) { isSaveData = true; isLowEnd = true; }
          var t = navigator.connection.effectiveType;
          if (t === 'slow-2g' || t === '2g' || t === '3g') isLowEnd = true;
        }
        if (isLowEnd) document.documentElement.setAttribute('data-low-end', 'true');
        if (isSaveData) document.documentElement.setAttribute('data-save-data', 'true');
      } catch(e) {}
    })();
  `;

  return (
    <html lang="en" className={`${serifFont.variable} ${sansFont.variable}`}>
      <head>
        {/* Fast inline low-end hardware & connection detection before first paint */}
        <script dangerouslySetInnerHTML={{ __html: lowEndDetectionScript }} />

        {/* JSON-LD Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased bg-brand-offwhite text-brand-slate min-h-screen flex flex-col selection:bg-brand-teal/20 selection:text-brand-navy">
        <SkipToContent />
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}
