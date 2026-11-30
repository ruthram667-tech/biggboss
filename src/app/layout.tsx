import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import MobileBottomBar from "@/components/MobileBottomBar";
import CartDrawer from "@/components/CartDrawer";
import SearchModal from "@/components/SearchModal";
import { BRANCHES } from "@/lib/constants";

const siteTitle =
  "BIGG BOSS Menswear | Men's Wear in Periyakulam, Bodi, Batlagundu, Aandipatti, Chinnamanur";
const siteDescription =
  "Shop premium men's shirts, pants, t-shirts, jackets, and kurtas at BIGG BOSS MENSWEAR. Visit our 6 branches in Periyakulam, Bodi, Batlagundu, Aandipatti, Chinnamanur, and Theni, Tamil Nadu.";

export const metadata: Metadata = {
  metadataBase: new URL("https://biggbossmenswear.in"),
  title: siteTitle,
  description: siteDescription,
  keywords: [
    "BIGG BOSS MENSWEAR",
    "men's fashion Tamil Nadu",
    "men's wear in Periyakulam",
    "men's wear in Bodi",
    "men's wear in Batlagundu",
    "men's wear in Aandipatti",
    "men's wear in Chinnamanur",
    "men's wear in Theni",
    "men's shirts",
    "men's pants",
    "men's kurtas",
  ],
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    siteName: "BIGG BOSS MENSWEAR",
    locale: "en_IN",
    type: "website",
    images: ["/images/logo.jpg"],
  },
};

const localBusinessSchema = BRANCHES.map((branch) => ({
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  name: `BIGG BOSS MENSWEAR - ${branch.name}`,
  image: "/images/logo.jpg",
  telephone: branch.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: branch.address,
    addressLocality: branch.name,
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: branch.lat,
    longitude: branch.lng,
  },
  openingHours: "Mo-Su 10:00-21:00",
  priceRange: "₹₹",
}));

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* ── Google Fonts via CDN (avoids build-time fetch issues) ──── */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700;800&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className="min-h-screen bg-white text-[#1C1C1E] antialiased flex flex-col"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <StoreProvider>
          <Suspense fallback={<div className="h-20 bg-[#1C1C1E]" />}>
            <Header />
          </Suspense>
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <SearchModal />
          <WhatsAppButton />
          <Suspense fallback={null}>
            <MobileBottomBar />
          </Suspense>
        </StoreProvider>
      </body>
    </html>
  );
}
