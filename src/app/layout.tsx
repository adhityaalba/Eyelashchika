import type { Metadata } from "next";
import { BUSINESS_INFO, DICTIONARY } from "@/content/business";
import "./globals.css";

export const metadata: Metadata = {
  title: DICTIONARY.id.meta.title,
  description: DICTIONARY.id.meta.description,
  keywords: [
    "salon eyelash dan nail art di Mojoroto, Kediri",
    "Eyelashchika",
    "Eyelash Chikaa Kediri",
    "eyelash extension Kediri",
    "nail art Mojoroto Kediri",
  ],
  openGraph: {
    title: DICTIONARY.id.meta.title,
    description: DICTIONARY.id.meta.description,
    locale: "id_ID",
    alternateLocale: ["en_US"],
    type: "website",
    images: [
      {
        url: "/images/gallery/hero-lash-macro.jpg",
        width: 864,
        height: 1152,
        alt: "Eyelashchika, Salon Eyelash & Nail Art di Mojoroto, Kediri",
      },
    ],
  },
  icons: {
    icon: "/images/chika-logo.png",
    apple: "/images/chika-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // LocalBusiness JSON-LD strictly using verified facts (no fabricated hours or fake review quotes)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: BUSINESS_INFO.name,
    alternateName: BUSINESS_INFO.instagramDisplayName,
    telephone: "+6281236284365",
    url: BUSINESS_INFO.instagramUrl,
    sameAs: [BUSINESS_INFO.instagramUrl, BUSINESS_INFO.googleMapsUrl],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Griya Taman Asri, Jl. Mayor Bismo, Mojoroto",
      addressLocality: "Kediri",
      addressRegion: "Jawa Timur",
      addressCountry: "ID",
    },
    hasMap: BUSINESS_INFO.googleMapsUrl,
  };

  return (
    <html lang="id">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
