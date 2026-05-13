"use client";

import { ProductCard } from "./ProductCard";
import { Product } from "@/lib/types";

interface ProductGridProps {
  products: Product[];
  title?: string;
  subtitle?: string;
}

export function ProductGrid({ products, title, subtitle }: ProductGridProps) {
  return (
    <section className="py-16 lg:py-24 px-6 lg:px-10 max-w-screen-xl mx-auto">
      {(title || subtitle) && (
        <div className="mb-12 lg:mb-16">
          {subtitle && (
            <p className="text-xs tracking-[0.25em] uppercase text-stone-400 mb-3">
              {subtitle}
            </p>
          )}
          {title && (
            <h2
              className="text-4xl lg:text-5xl font-light text-stone-900"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              {title}
            </h2>
          )}
        </div>
      )}

      {products.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-stone-400 text-sm tracking-wider">
            No products found in this category.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-12">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      )}
    </section>
  );
}
