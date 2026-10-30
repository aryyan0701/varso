import type { Metadata } from "next";
import localFont from "next/font/local";
import { Roboto } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";

// Main heading and UI font throughout the site: Google Sans
const googleSans = localFont({
  src: [
    {
      path: "../public/fonts/GoogleSans-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/GoogleSans-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/GoogleSans-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-google-sans",
  display: "swap",
});

// Supportive body font throughout the site: Roboto
const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

export const viewport = {
  themeColor: "#1E2947",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://varsohouse.com"),
  title: {
    default: "Varso House · Dumas, Surat | Vegetarian Dining House & All-Day Café",
    template: "%s | Varso House",
  },
  description:
    "Varso House is an Indo-Portuguese inspired vegetarian dining house and all-day café in Dumas, Surat. Crafted for unhurried meals, intimate dinners, and curated celebrations.",
  keywords: [
    "Varso House",
    "Varso House Dumas",
    "Varso Surat",
    "Vegetarian dining Surat",
    "Fine dining Dumas Surat",
    "All-day café Surat",
    "Indo-Portuguese architecture Dumas",
    "Private dining Surat",
    "Celebration venue Dumas",
    "Best restaurants in Surat",
    "Sultanabad Dumas dining",
  ],
  authors: [{ name: "Varso House" }],
  creator: "Varso House",
  publisher: "Varso House",
  category: "restaurant",
  alternates: {
    canonical: "https://varsohouse.com",
  },
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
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
  icons: {
    icon: "/images/varso_logo.jpg",
    shortcut: "/images/varso_logo.jpg",
    apple: "/images/varso_logo.jpg",
  },
  openGraph: {
    type: "website",
    title: "Varso House · Dumas, Surat | Vegetarian Dining House & Café",
    description:
      "A house once held stories. Now it holds tables, lit softly in their place. Progressive vegetarian dining, intimate courtyards, and celebrations in Dumas, Surat.",
    locale: "en_IN",
    url: "https://varsohouse.com",
    siteName: "Varso House",
    images: [
      {
        url: "/images/house-exterior.png",
        width: 1200,
        height: 630,
        alt: "Varso House Heritage Dining Residence — Dumas, Surat",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Varso House · Dumas, Surat | Vegetarian Dining House & Café",
    description:
      "Progressive vegetarian dining, all-day café, and celebration residence in Dumas, Surat. Inspired by Indo-Portuguese coastal heritage.",
    images: ["/images/house-exterior.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["Restaurant", "CafeOrCoffeeShop"],
  name: "Varso House",
  alternateName: "Varso House Dumas",
  description:
    "An Indo-Portuguese inspired progressive vegetarian dining house and all-day café in Dumas, Surat, crafted for unhurried meals, intimate dinners, and celebratory gatherings.",
  url: "https://varsohouse.com",
  logo: "https://varsohouse.com/images/varso_logo.jpg",
  image: "https://varsohouse.com/images/house-exterior.png",
  telephone: "+917567561618",
  priceRange: "₹₹₹",
  servesCuisine: ["Vegetarian", "Modern Indian", "Contemporary Progressive"],
  acceptsReservations: "True",
  address: {
    "@type": "PostalAddress",
    streetAddress: "869, Sultanabad, Surat, Dumas",
    addressLocality: "Dumas, Surat",
    addressRegion: "Gujarat",
    postalCode: "394550",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 21.08,
    longitude: 72.71,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "11:30",
      closes: "23:30",
    },
  ],
  menu: "https://varsohouse.com/#dining",
  sameAs: [
    "https://www.instagram.com/varso.house/",
    "https://www.tablecheck.com/en/varso-hospitality-varso-house/reserve/message?utm_source=google",
    "https://wa.me/917567561618",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${googleSans.variable} ${roboto.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-varso-ivory text-varso-navy min-h-screen relative antialiased selection:bg-varso-blush selection:text-varso-navy font-body">
        {/* Skip to main content link for keyboard navigation */}
        <a
          href="#main-content"
          className="fixed -top-32 left-4 z-[99999] px-5 py-3 bg-varso-navy text-varso-ivory font-grotesk text-xs font-semibold uppercase tracking-wider border border-varso-brass rounded-xs shadow-lg transition-[top] duration-200 focus:top-4 focus:outline-none focus:ring-2 focus:ring-varso-brass"
        >
          Skip to main content
        </a>

        {/* Filmic texture grain layer */}
        <div className="film-grain-overlay" aria-hidden="true" />

        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
