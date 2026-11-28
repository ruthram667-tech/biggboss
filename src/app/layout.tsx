import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import MobileBottomBar from "@/components/MobileBottomBar";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700", "800"],
  variable: "--font-heading",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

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
    <html lang="en" className={`${montserrat.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-white text-charcoal antialiased flex flex-col">
        <Header />
        {children}
        <Footer />
        <WhatsAppButton />
        <MobileBottomBar />
      </body>
    </html>
  );
}
