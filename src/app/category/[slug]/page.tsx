import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getProductsByCategory, CATEGORIES } from "@/lib/data";
import { CategoryClient } from "./CategoryClient";
import { ProductGridSkeleton } from "@/components/Skeletons";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Generate metadata dynamically
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);

  const names: Record<string, string> = {
    women: "Women",
    men: "Men",
    accessories: "Accessories",
    new: "New Arrivals",
    sale: "Sale",
  };
  const name = category?.name ?? names[slug] ?? slug;

  return {
    title: `${name} — ATARAGA`,
    description:
      category?.description ??
      `Shop ATARAGA's ${name} collection. Luxury pieces crafted for the discerning wardrobe.`,
  };
}

// Static params for ISR/pre-rendering
export function generateStaticParams() {
  return [
    { slug: "women" },
    { slug: "men" },
    { slug: "accessories" },
    { slug: "new" },
    { slug: "sale" },
  ];
}

const CATEGORY_META: Record<string, { name: string; description: string }> = {
  women: {
    name: "Women",
    description:
      "Refined pieces for the discerning woman. From fluid silks to structured tailoring.",
  },
  men: {
    name: "Men",
    description:
      "Considered essentials for the modern man. Timeless forms, exceptional materials.",
  },
  accessories: {
    name: "Accessories",
    description:
      "The finishing touch. Crafted objects of enduring beauty and function.",
  },
  new: {
    name: "New Arrivals",
    description:
      "The latest additions to the ATARAGA collection. Freshly arrived from our ateliers.",
  },
  sale: {
    name: "Sale",
    description:
      "Selected pieces at reduced price. Exceptional quality, enduring value.",
  },
};

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const meta = CATEGORY_META[slug];
  if (!meta) notFound();

  const products = getProductsByCategory(slug);

  return (
    <Suspense
      fallback={
        <div className="pt-40 pb-16 max-w-screen-xl mx-auto px-6 lg:px-10">
          <ProductGridSkeleton count={8} />
        </div>
      }
    >
      <CategoryClient
        products={products}
        categoryName={meta.name}
        categoryDescription={meta.description}
      />
    </Suspense>
  );
}
