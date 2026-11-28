import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

/**
 * AdSense — intentionally inert.
 *
 * The publisher account is created but NOT yet approved, so nothing is loaded
 * by default: no third-party script, no ad requests, no auto-ads. This keeps the
 * site inside Google's guidance to add AdSense code only once the account is
 * approved and the site is ready to serve ads.
 *
 * Also a business decision: this is a B2B services site, so qualified leads
 * matter more than impressions. Leave this false unless that changes.
 */
const ADSENSE_CLIENT_ID = "ca-pub-5481732981503859";
const ADS_ENABLED = false;

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MAB Modules - Professional Magento 2 Extensions & E-commerce Solutions Algeria",
  description: "Leading Algerian e-commerce solutions provider. 29+ Magento 2 extensions, multi-courier shipping (Yalidine & more), online payment services, Yassir Cash, Gifty.dz gift cards, Akeneo PIM, ETL pipelines, and server deployment. Trusted by Algerian businesses for professional e-commerce development.",
  keywords: [
    // Primary Algerian market
    "Magento 2 Algeria",
    "e-commerce Algeria",
    "Yalidine integration",
    "multi-courier Algeria",
    "Algerian shipping",
    "58 wilayas",
    "Yalidine Express",
    "COD Algeria",
    "Algerian e-commerce platform",
    "Magento developer Algeria",
    "e-commerce development Algeria",
    "Techno Stationery",
    "Mounir Abderrahmani",
    
    // Shipping & Courier
    "multi-courier shipping",
    "courier integration Algeria",
    "Yalidine carrier",
    "shipping API",
    "delivery centers Algeria",
    "stop desk",
    "source pickup",
    "cash on delivery",
    
    // Payment services
    "online payment Algeria",
    "payment gateway Algeria",
    "Yassir Cash",
    "Yassir Cash Algeria",
    "Gifty.dz",
    "Gifty gift cards",
    "gift card integration",
    "digital payments Algeria",
    "credit card payment",
    "digital wallet Algeria",
    
    // Products & Services
    "Magento 2 extensions",
    "Magento modules",
    "Akeneo PIM",
    "PIM integration",
    "ETL pipeline",
    "data integration",
    "shipping integration",
    "multi-source inventory",
    "checkout customization",
    "social login",
    "push notifications",
    
    // Technical
    "Magento 2.4.x",
    "PHP development",
    "MySQL",
    "Redis",
    "Elasticsearch",
    "Firebase hosting",
    "server deployment",
    "Linux server",
    "Nginx configuration",
    "performance optimization",
    
    // Services
    "e-commerce consulting",
    "server installation",
    "production deployment",
    "enterprise infrastructure",
    "Magento development",
    "system integration",
    "security audit",
    "performance audit",
    "training services",
    
    // Geographic
    "Algeria",
    "Algerian market",
    "North Africa",
    "MENA region",
    "DZ",
    "wilaya",
    
    // Industry terms
    "online store",
    "online shopping Algeria",
    "payment gateway",
    "inventory management",
    "order management",
    "customer management",
    "product catalog",
  ],
  authors: [{ name: "Mounir Abderrahmani" }, { name: "MAB Modules" }],
  creator: "MAB Modules",
  publisher: "Techno Stationery",
  icons: {
    icon: [
      { url: "/assets/mab-icon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/assets/mab-icon.svg", type: "image/svg+xml" },
    ],
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://mab-modules.com"),
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/en",
      "fr-FR": "/fr",
      "ar-DZ": "/ar",
    },
  },
  openGraph: {
    title: "MAB Modules - Professional Magento 2 Extensions & Multi-Courier Shipping Algeria",
    description: "29+ professional Magento 2 extensions and enterprise e-commerce solutions. Multi-courier shipping (Yalidine & more), online payment services, Yassir Cash, Gifty.dz gift cards, Akeneo PIM, ETL pipelines, server deployment. Built specifically for the Algerian market.",
    url: "https://mab-modules.com",
    siteName: "MAB Modules",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/assets/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "MAB Modules - Magento 2 Extensions for Algeria",
      },
      {
        url: "/assets/mab-icon.svg",
        width: 400,
        height: 400,
        alt: "MAB Modules Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MAB Modules - Professional Magento 2 Extensions",
    description: "Leading Algerian e-commerce solutions: Magento 2 extensions, multi-courier shipping, online payments, Yassir Cash, Gifty.dz, Akeneo PIM, ETL pipelines, and professional services.",
    images: ["/assets/og-image.jpg"],
  },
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
  verification: {
    google: "your-google-verification-code",
  },
  category: "E-commerce",
  other: {
    "geo.region": "DZ",
    "geo.placename": "Algeria",
    "geo.position": "36.7538;3.0588",
    "icbm": "36.7538,3.0588",
    "language": "en, fr, ar",
    "revisit-after": "7 days",
    "distribution": "global",
    "rating": "general",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <html lang="en" dir="ltr" suppressHydrationWarning className={`${inter.variable} h-full antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Noto+Sans+Arabic:wght@400;500;600;700;800&display=swap" rel="stylesheet" />

        {/*
          AdSense — intentionally inert.
          The publisher account (ca-pub-5481732981503859) is not approved yet.

          NOTE: this is a B2B services site (Magento extensions, Yalidine
          integration, ETL). Display ads are the wrong monetisation model here —
          the revenue comes from qualified B2B leads, not impressions. Keep this
          disabled unless that changes; a "request a quote" funnel is the better
          lever. No auto-ads are used anywhere.
        */}
        {ADS_ENABLED && (
          <script
            async
            crossOrigin="anonymous"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`}
          />
        )}
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
