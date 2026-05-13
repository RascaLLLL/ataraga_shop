"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/lib/data";
import { Product } from "@/lib/types";
import { formatPrice } from "@/lib/data";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      setQuery("");
      setResults([]);
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    const q = query.toLowerCase();
    const filtered = PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some((t) => t.includes(q))
    ).slice(0, 5);
    setResults(filtered);
  }, [query]);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const popularSearches = ["Silk", "Cashmere", "New Arrivals", "Coats"];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-stone-900/50 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed top-0 left-0 right-0 z-50 bg-stone-50 shadow-xl"
          >
            <div className="mx-auto max-w-screen-xl px-6 lg:px-10 py-6">
              {/* Search Input */}
              <div className="flex items-center gap-4 border-b border-stone-300 pb-4">
                <Search size={20} className="text-stone-400 shrink-0" strokeWidth={1.5} />
                <input
                  ref={inputRef}
                  id="search-input"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search for products, brands, categories..."
                  className="flex-1 bg-transparent text-stone-900 text-lg outline-none placeholder:text-stone-400"
                  aria-label="Search products"
                />
                <button
                  onClick={onClose}
                  aria-label="Close search"
                  className="p-1 text-stone-500 hover:text-stone-900 transition-colors"
                >
                  <X size={18} strokeWidth={1.5} />
                </button>
              </div>

              {/* Results or Popular Searches */}
              <div className="py-6">
                {results.length > 0 ? (
                  <div className="space-y-1">
                    <p className="text-xs tracking-[0.15em] uppercase text-stone-400 mb-4">
                      Results ({results.length})
                    </p>
                    {results.map((product) => (
                      <Link
                        key={product.id}
                        href={`/product/${product.slug}`}
                        onClick={onClose}
                        className="flex items-center gap-4 p-3 rounded hover:bg-stone-100 transition-colors group"
                      >
                        <div className="w-12 h-16 bg-stone-200 overflow-hidden rounded shrink-0">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={product.images[0].url}
                            alt={product.images[0].alt}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs tracking-[0.1em] uppercase text-stone-400">
                            {product.brand}
                          </p>
                          <p className="text-sm text-stone-900 font-medium truncate">
                            {product.name}
                          </p>
                          <p className="text-sm text-stone-600">
                            {formatPrice(product.price, product.currency)}
                          </p>
                        </div>
                        <ArrowRight
                          size={14}
                          className="text-stone-400 group-hover:text-stone-900 transition-colors shrink-0"
                          strokeWidth={1.5}
                        />
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div>
                    <p className="text-xs tracking-[0.15em] uppercase text-stone-400 mb-4">
                      Popular Searches
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {popularSearches.map((term) => (
                        <button
                          key={term}
                          onClick={() => setQuery(term)}
                          className="px-4 py-2 text-xs tracking-[0.1em] uppercase border border-stone-300 text-stone-600 hover:border-stone-900 hover:text-stone-900 transition-colors"
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
