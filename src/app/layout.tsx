import type { Metadata, Viewport } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import { site } from "@/config/site";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

const title = `${site.name} · Farm stay in Boraj, Jaipur`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description: site.description,
  alternates: { canonical: "/" },
  keywords: ["farm stay Jaipur", "farmhouse in Boraj", "farmhouse with private pool near Jaipur", "The Prem Bagh"],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: site.name,
    title,
    description: site.description,
    images: [{ url: "/images/p01-hero-pool.jpg", width: 1600, height: 1199, alt: "The Prem Bagh pool and farmhouse at night" }],
  },
  twitter: { card: "summary_large_image", title, description: site.description, images: ["/images/p01-hero-pool.jpg"] },
};

export const viewport: Viewport = {
  themeColor: "#EEF1E6",
};

/** Search engines read this to show the farmhouse as a place to stay, with its rating. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: site.name,
  description: site.description,
  url: site.url,
  image: `${site.url}/images/p01-hero-pool.jpg`,
  address: { "@type": "PostalAddress", addressLocality: "Boraj, Jaipur", addressRegion: "Rajasthan", addressCountry: "IN" },
  geo: { "@type": "GeoCoordinates", latitude: 26.86666, longitude: 75.52303 },
  checkinTime: "15:00",
  checkoutTime: "11:00",
  petsAllowed: true,
  sameAs: [`https://www.instagram.com/${site.instagram.handle}/`],
  aggregateRating: { "@type": "AggregateRating", ratingValue: site.airbnb.rating, reviewCount: site.airbnb.reviewCount },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable} antialiased`}>
      <body className="min-h-dvh">
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
