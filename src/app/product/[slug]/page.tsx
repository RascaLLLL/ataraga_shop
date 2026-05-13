import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getProductBySlug, PRODUCTS } from "@/lib/data";
import { ProductClient } from "./ProductClient";
import { ProductDetailSkeleton } from "@/components/Skeletons";
import { ProductCard } from "@/components/ProductCard";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found | ATARAGA" };
  return {
    title: `${product.name} — ${product.brand}`,
    description: product.description,
    openGraph: {
      images: [{ url: product.images[0]?.url }],
    },
  };
}

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) notFound();

  // Related products: same category, different product
  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  return (
    <>
      <Suspense fallback={<ProductDetailSkeleton />}>
        <ProductClient product={product} />
      </Suspense>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="py-16 lg:py-20 border-t border-stone-100 bg-stone-50">
          <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
            <div className="mb-10">
              <p className="text-xs tracking-[0.25em] uppercase text-stone-400 mb-2">
                You May Also Like
              </p>
              <h2
                className="text-3xl lg:text-4xl font-light text-stone-900"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                Related Pieces
              </h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-12">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
