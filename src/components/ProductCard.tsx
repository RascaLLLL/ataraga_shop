"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Product } from "@/lib/types";
import { formatPrice } from "@/lib/data";
import { useState } from "react";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { addItem } = useCart();
  const hasDiscount = product.originalPrice && product.originalPrice > product.price;
  const availableSizes = product.variants.filter((v) => v.available);

  function handleQuickAdd(e: React.MouseEvent) {
    e.preventDefault();
    if (availableSizes.length === 1) {
      addItem(product, availableSizes[0].size);
    } else if (availableSizes.length > 1) {
      // Default to first available size for quick add
      addItem(product, availableSizes[0].size);
    }
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group"
    >
      <Link href={`/product/${product.slug}`} className="block">
        {/* Image Container */}
        <div className="relative aspect-product bg-stone-100 overflow-hidden mb-4">
          {/* Primary image */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.images[0].url}
            alt={product.images[0].alt}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
              isHovered && product.images.length > 1 ? "opacity-0" : "opacity-100"
            }`}
          />
          {/* Secondary image on hover */}
          {product.images.length > 1 && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={product.images[1].url}
              alt={product.images[1].alt}
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
                isHovered ? "opacity-100 scale-105" : "opacity-0 scale-100"
              }`}
            />
          )}

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.isNew && (
              <span className="bg-stone-900 text-stone-50 text-[9px] tracking-[0.18em] uppercase px-2 py-1">
                New
              </span>
            )}
            {product.isSale && (
              <span className="bg-stone-600 text-stone-50 text-[9px] tracking-[0.18em] uppercase px-2 py-1">
                Sale
              </span>
            )}
          </div>

          {/* Quick Add button */}
          <motion.button
            initial={false}
            animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 8 }}
            transition={{ duration: 0.2 }}
            onClick={handleQuickAdd}
            aria-label={`Quick add ${product.name} to cart`}
            className="absolute bottom-3 left-3 right-3 bg-stone-50/95 backdrop-blur-sm text-stone-900 text-[10px] tracking-[0.15em] uppercase py-3 hover:bg-stone-900 hover:text-stone-50 transition-colors duration-200 flex items-center justify-center gap-2"
          >
            Quick Add
            <ArrowRight size={10} strokeWidth={2} />
          </motion.button>
        </div>

        {/* Product Info */}
        <div className="space-y-1">
          <p className="text-[10px] tracking-[0.18em] uppercase text-stone-400">
            {product.brand}
          </p>
          <h3 className="text-sm text-stone-900 group-hover:text-stone-600 transition-colors leading-snug">
            {product.name}
          </h3>
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-medium text-stone-900">
              {formatPrice(product.price, product.currency)}
            </span>
            {hasDiscount && (
              <span className="text-xs text-stone-400 line-through">
                {formatPrice(product.originalPrice!, product.currency)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
