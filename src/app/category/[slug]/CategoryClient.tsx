"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, X, ChevronDown } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { Product, SortOption } from "@/lib/types";

interface CategoryClientProps {
  products: Product[];
  categoryName: string;
  categoryDescription: string;
}

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "bestselling", label: "Bestselling" },
];

function sortProducts(products: Product[], sort: SortOption): Product[] {
  const sorted = [...products];
  switch (sort) {
    case "price-asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "price-desc":
      return sorted.sort((a, b) => b.price - a.price);
    case "newest":
      return sorted.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    case "bestselling":
      return sorted.sort((a, b) => b.reviewCount - a.reviewCount);
    default:
      return sorted.sort(
        (a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0)
      );
  }
}

export function CategoryClient({
  products,
  categoryName,
  categoryDescription,
}: CategoryClientProps) {
  const searchParams = useSearchParams();
  const subFilter = searchParams.get("sub");
  const [sort, setSort] = useState<SortOption>("featured");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);

  const filtered = subFilter
    ? products.filter((p) => p.subcategory === subFilter)
    : products;
  const sorted = sortProducts(filtered, sort);

  return (
    <div className="pt-24 pb-16 min-h-dvh">
      {/* Category Header */}
      <div className="max-w-screen-xl mx-auto px-6 lg:px-10 pt-10 pb-12 border-b border-stone-200">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs tracking-[0.25em] uppercase text-stone-400 mb-3"
        >
          Collection
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl lg:text-6xl font-light text-stone-900 mb-4"
          style={{ fontFamily: "var(--font-cormorant)" }}
        >
          {categoryName}
        </motion.h1>
        {categoryDescription && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-sm text-stone-500 max-w-lg leading-relaxed"
          >
            {categoryDescription}
          </motion.p>
        )}
      </div>

      {/* Filters Bar */}
      <div className="sticky top-16 z-30 bg-stone-50/95 backdrop-blur-sm border-b border-stone-200">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between h-12">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="flex items-center gap-2 text-xs tracking-[0.1em] uppercase text-stone-600 hover:text-stone-900 transition-colors"
              >
                <SlidersHorizontal size={14} strokeWidth={1.5} />
                Filter
              </button>
              {subFilter && (
                <span className="flex items-center gap-1.5 text-xs bg-stone-900 text-stone-50 px-3 py-1 tracking-wide">
                  {subFilter}
                  <button
                    onClick={() => {
                      const url = new URL(window.location.href);
                      url.searchParams.delete("sub");
                      window.history.pushState({}, "", url.toString());
                      window.location.reload();
                    }}
                    aria-label="Remove filter"
                  >
                    <X size={10} strokeWidth={2} />
                  </button>
                </span>
              )}
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs text-stone-400">
                {sorted.length} results
              </span>

              {/* Sort dropdown */}
              <div className="relative">
                <button
                  id="sort-button"
                  onClick={() => setIsSortOpen(!isSortOpen)}
                  className="flex items-center gap-1.5 text-xs tracking-[0.1em] uppercase text-stone-600 hover:text-stone-900 transition-colors"
                >
                  Sort: {SORT_OPTIONS.find((o) => o.value === sort)?.label}
                  <ChevronDown
                    size={12}
                    className={`transition-transform ${isSortOpen ? "rotate-180" : ""}`}
                  />
                </button>
                <AnimatePresence>
                  {isSortOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="absolute right-0 top-full mt-2 w-48 bg-stone-50 border border-stone-200 shadow-lg py-1 z-50"
                    >
                      {SORT_OPTIONS.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => {
                            setSort(option.value);
                            setIsSortOpen(false);
                          }}
                          className={`block w-full text-left px-4 py-2.5 text-xs tracking-wide hover:bg-stone-100 transition-colors ${
                            sort === option.value
                              ? "text-stone-900 font-medium"
                              : "text-stone-600"
                          }`}
                        >
                          {option.label}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-screen-xl mx-auto px-6 lg:px-10 py-12">
        {sorted.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-stone-400 text-sm">
              No products found in this category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-12">
            {sorted.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
