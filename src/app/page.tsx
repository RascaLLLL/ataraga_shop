import { HeroSection } from "@/components/HeroSection";
import { FeaturedProducts } from "@/components/FeaturedProducts";
import { CategorySection } from "@/components/CategorySection";
import { EditorialBanner } from "@/components/EditorialBanner";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ATARAGA — Quiet Luxury. Considered Design.",
  description:
    "Discover ATARAGA's latest collection of luxury silk, cashmere, and wool pieces. Crafted in Europe from the world's finest materials.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedProducts />
      <CategorySection />
      <EditorialBanner />
    </>
  );
}
