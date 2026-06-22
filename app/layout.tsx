import type { Metadata, Viewport } from "next";
import { Cinzel, Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

/* ── Self-hosted Fonts (font-display: swap) ── */
const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

/* ── Viewport (NEVER zoom-lock — Part 0 rule) ── */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: "cover",
};

/* ── SEO Metadata ── */
export const metadata: Metadata = {
  metadataBase: new URL("https://theegracegarden.com"),
  title:
    "Thee Grace Garden — Wedding Lawn & Banquet Hall in Kanpur (Koyla Nagar)",
  description:
    "Thee Grace Garden: Kanpur's premier wedding lawn & banquet hall in Koyla Nagar, Daheli Sujanpur. Three lawns, two AC banquet halls, 150+ car parking. 4.4★ rated, 1300+ celebrations. Book your dream wedding today.",
  keywords: [
    "wedding lawn in Kanpur",
    "banquet hall Koyla Nagar",
    "marriage garden Daheli Sujanpur",
    "AC banquet hall Kanpur",
    "wedding venue Kanpur",
    "Thee Grace Garden",
    "The Grace Garden Kanpur",
  ],
  authors: [{ name: "Thee Grace Garden" }],
  creator: "Thee Grace Garden",
  publisher: "Thee Grace Garden",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://theegracegarden.com",
    siteName: "Thee Grace Garden",
    title:
      "Thee Grace Garden — Wedding Lawn & Banquet Hall in Kanpur (Koyla Nagar)",
    description:
      "Kanpur's premier wedding lawn & banquet hall. Three lawns, two AC banquet halls, 150+ car parking. 4.4★ rated, 1300+ celebrations.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Thee Grace Garden — Wedding Lawn & Banquet Hall in Kanpur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Thee Grace Garden — Wedding Lawn & Banquet Hall in Kanpur",
    description:
      "Three lawns, two AC banquet halls, 150+ car parking. 4.4★ rated. Book your dream celebration.",
  },
  alternates: {
    canonical: "https://theegracegarden.com",
  },
};

/* ── JSON-LD Structured Data ── */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EventVenue",
  name: "Thee Grace Garden",
  alternateName: ["The Grace Garden", "Thee Grace Lawn"],
  description:
    "An established, grand, one-stop wedding & banquet destination in Kanpur — three lawns, two banquet halls, comfortable rooms and ample parking, for celebrations from intimate to monumental.",
  url: "https://theegracegarden.com",
  telephone: ["+919389020601", "+917678882888"],
  email: "theegracegroup@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "143/13A, Koyla Nagar, Daheli Sujanpur",
    addressLocality: "Kanpur",
    addressRegion: "Uttar Pradesh",
    postalCode: "208021",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 26.47,
    longitude: 80.35,
  },
  openingHoursSpecification: {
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
    opens: "10:00",
    closes: "20:00",
  },
  priceRange: "₹₹₹",
  sameAs: [
    "https://www.instagram.com/theegracegarden/",
    "https://www.youtube.com/channel/UC5XuFLXHIQvYX-hrxs9iuIw",
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.4",
    reviewCount: "1300",
    bestRating: "5",
  },
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Three Party Lawns" },
    {
      "@type": "LocationFeatureSpecification",
      name: "Two AC Banquet Halls",
    },
    { "@type": "LocationFeatureSpecification", name: "AC Guest Rooms" },
    { "@type": "LocationFeatureSpecification", name: "In-house Catering" },
    { "@type": "LocationFeatureSpecification", name: "Parking for 150+ Cars" },
    { "@type": "LocationFeatureSpecification", name: "Power Backup" },
    { "@type": "LocationFeatureSpecification", name: "Valet Parking" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${cormorant.variable} ${inter.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-brand-black text-brand-ivory font-body antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
