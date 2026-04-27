import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nagi Builders LTD — Builders in Blackburn, Lancashire",
  description:
    "Extensions, loft conversions, new builds and renovations across Blackburn and Lancashire. Free quotes. Fully insured.",
  openGraph: {
    title: "Nagi Builders LTD — Builders in Blackburn, Lancashire",
    description:
      "Extensions, loft conversions, new builds and renovations across Blackburn and Lancashire. Free quotes. Fully insured.",
    url: "https://nagibuilders.co.uk",
    siteName: "Nagi Builders LTD",
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nagi Builders LTD — Builders in Blackburn, Lancashire",
    description:
      "Extensions, loft conversions, new builds and renovations across Blackburn and Lancashire. Free quotes. Fully insured.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Nagi Builders LTD",
  address: {
    "@type": "PostalAddress",
    streetAddress: "3 Canterbury St",
    addressLocality: "Blackburn",
    postalCode: "BB2 2HP",
    addressCountry: "GB",
  },
  telephone: "07462173625",
  geo: {
    "@type": "GeoCoordinates",
    latitude: 53.747,
    longitude: -2.487,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
      opens: "08:30",
      closes: "17:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "08:30",
      closes: "15:30",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${fraunces.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
