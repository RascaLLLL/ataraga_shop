import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { Navbar } from "@/components/Navbar";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | ATARAGA",
    default: "ATARAGA — Quiet Luxury. Considered Design.",
  },
  description:
    "ATARAGA is a luxury fashion house devoted to the art of considered dressing. Discover refined silk, cashmere, and wool pieces of enduring beauty.",
  keywords: [
    "luxury fashion",
    "designer clothing",
    "cashmere",
    "silk",
    "minimalist",
    "ataraga",
  ],
  openGraph: {
    title: "ATARAGA — Quiet Luxury. Considered Design.",
    description:
      "Discover refined luxury fashion — silk blazers, cashmere coats, and considered essentials.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "ATARAGA",
    description: "Quiet Luxury. Considered Design.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${cormorant.variable}`}
      style={
        {
          "--font-body": "var(--font-inter)",
          "--font-display": "var(--font-cormorant)",
        } as React.CSSProperties
      }
    >
      <body className="flex min-h-dvh flex-col antialiased bg-stone-50">
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
