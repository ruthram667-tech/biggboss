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

const siteTitle = "BIGG BOSS MENSWEAR | Premium Men's Fashion in Tamil Nadu";
const siteDescription =
  "Shop premium men's shirts, pants, t-shirts, jackets, and kurtas at BIGG BOSS MENSWEAR. Visit our showrooms in Periyakulam, Bodi, Batlagundu, Aandipatti, Chinnamanur, and Theni, Tamil Nadu.";

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  keywords: [
    "BIGG BOSS MENSWEAR",
    "men's fashion Tamil Nadu",
    "menswear Periyakulam",
    "menswear Bodi",
    "menswear Batlagundu",
    "menswear Aandipatti",
    "menswear Chinnamanur",
    "menswear Theni",
    "men's shirts",
    "men's pants",
    "men's kurtas",
    "men's wear in Batlagundu",
    "men's wear in Periyakulam",
    "men's wear in Bodi",
  ],
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    siteName: "BIGG BOSS MENSWEAR",
    locale: "en_IN",
    type: "website",
  },
};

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
        <StoreProvider>
          <Header />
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
