"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Heart, ChevronDown, Star } from "lucide-react";
import { Product } from "@/lib/types";
import { formatPrice } from "@/lib/data";
import { useCart } from "@/context/CartContext";

interface ProductClientProps {
  product: Product;
}

export function ProductClient({ product }: ProductClientProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [sizeError, setSizeError] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | null>("description");
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const { addItem } = useCart();

  const hasDiscount =
    product.originalPrice && product.originalPrice > product.price;
  const discountPct = hasDiscount
    ? Math.round(
        ((product.originalPrice! - product.price) / product.originalPrice!) *
          100
      )
    : 0;

  function handleAddToCart() {
    if (!selectedSize) {
      setSizeError(true);
      setTimeout(() => setSizeError(false), 2000);
      return;
    }
    addItem(product, selectedSize);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  }

  const accordions = [
    {
      id: "description",
      label: "Description",
      content: product.description,
    },
    {
      id: "details",
      label: "Product Details",
      content: (
        <ul className="space-y-1.5">
          {product.details.map((d) => (
            <li key={d} className="flex gap-2 text-sm text-stone-600">
              <span className="text-stone-400 mt-1">—</span>
              {d}
            </li>
          ))}
        </ul>
      ),
    },
    {
      id: "shipping",
      label: "Shipping & Returns",
      content:
        "Complimentary shipping on all orders over $500. Standard delivery 3–5 business days. Returns accepted within 30 days in original condition.",
    },
  ];

  return (
    <div className="pt-20 min-h-dvh">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-10 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20">
          {/* Images */}
          <div className="space-y-3">
            {/* Main image */}
            <div className="relative aspect-product bg-stone-100 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  src={product.images[selectedImage]?.url}
                  alt={product.images[selectedImage]?.alt}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.isNew && (
                  <span className="bg-stone-900 text-stone-50 text-[9px] tracking-[0.18em] uppercase px-2 py-1">
                    New
                  </span>
                )}
                {product.isSale && (
                  <span className="bg-stone-600 text-stone-50 text-[9px] tracking-[0.18em] uppercase px-2 py-1">
                    -{discountPct}%
                  </span>
                )}
              </div>
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`aspect-product bg-stone-100 overflow-hidden border-2 transition-colors ${
                      selectedImage === i
                        ? "border-stone-900"
                        : "border-transparent hover:border-stone-300"
                    }`}
                    aria-label={`View image ${i + 1}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img.url}
                      alt={img.alt}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="flex flex-col gap-6 lg:pt-2">
            {/* Brand + Name */}
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-stone-400 mb-2">
                {product.brand}
              </p>
              <h1
                className="text-4xl lg:text-5xl font-light text-stone-900 leading-tight mb-3"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                {product.name}
              </h1>
              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={12}
                      className={
                        i < Math.floor(product.rating)
                          ? "fill-stone-800 text-stone-800"
                          : "text-stone-300"
                      }
                      strokeWidth={1}
                    />
                  ))}
                </div>
                <span className="text-xs text-stone-400">
                  {product.rating} ({product.reviewCount} reviews)
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-2xl font-medium text-stone-900">
                {formatPrice(product.price, product.currency)}
              </span>
              {hasDiscount && (
                <span className="text-lg text-stone-400 line-through">
                  {formatPrice(product.originalPrice!, product.currency)}
                </span>
              )}
            </div>

            {/* Size Selector */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs tracking-[0.15em] uppercase text-stone-700">
                  Select Size
                </p>
                <button className="text-xs text-stone-400 underline hover:text-stone-700 transition-colors">
                  Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant) => (
                  <button
                    key={variant.size}
                    onClick={() => {
                      if (variant.available) {
                        setSelectedSize(variant.size);
                        setSizeError(false);
                      }
                    }}
                    disabled={!variant.available}
                    className={`
                      min-w-[3rem] h-10 px-3 text-xs tracking-wide border transition-all
                      ${
                        selectedSize === variant.size
                          ? "border-stone-900 bg-stone-900 text-stone-50"
                          : variant.available
                          ? "border-stone-300 text-stone-700 hover:border-stone-900 hover:text-stone-900"
                          : "border-stone-200 text-stone-300 cursor-not-allowed line-through"
                      }
                    `}
                    aria-label={`Size ${variant.size}${!variant.available ? " (unavailable)" : ""}`}
                  >
                    {variant.size}
                  </button>
                ))}
              </div>
              <AnimatePresence>
                {sizeError && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-xs text-red-500 mt-2"
                  >
                    Please select a size to continue
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                id="add-to-cart-button"
                onClick={handleAddToCart}
                className={`
                  flex-1 flex items-center justify-center gap-2 py-4 text-xs tracking-[0.2em] uppercase transition-all duration-300
                  ${
                    addedToCart
                      ? "bg-stone-600 text-stone-50"
                      : "bg-stone-900 text-stone-50 hover:bg-stone-800"
                  }
                `}
              >
                <ShoppingBag size={14} strokeWidth={1.5} />
                {addedToCart ? "Added to Bag" : "Add to Bag"}
              </button>
              <button
                id="wishlist-button"
                onClick={() => setIsWishlisted(!isWishlisted)}
                aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                className="w-14 h-14 border border-stone-300 flex items-center justify-center text-stone-600 hover:border-stone-900 hover:text-stone-900 transition-colors"
              >
                <Heart
                  size={16}
                  strokeWidth={1.5}
                  className={isWishlisted ? "fill-stone-900 text-stone-900" : ""}
                />
              </button>
            </div>

            {/* Trust Signals */}
            <div className="flex flex-col gap-2 py-4 border-y border-stone-100">
              {[
                "Free shipping on orders over $500",
                "30-day returns",
                "Authenticity guaranteed",
              ].map((signal) => (
                <p key={signal} className="text-xs text-stone-500 tracking-wide flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-stone-400 shrink-0" />
                  {signal}
                </p>
              ))}
            </div>

            {/* Accordions */}
            <div className="space-y-0 divide-y divide-stone-100">
              {accordions.map(({ id, label, content }) => (
                <div key={id}>
                  <button
                    onClick={() =>
                      setOpenAccordion(openAccordion === id ? null : id)
                    }
                    className="w-full flex items-center justify-between py-4 text-left"
                    aria-expanded={openAccordion === id}
                  >
                    <span className="text-xs tracking-[0.15em] uppercase text-stone-700">
                      {label}
                    </span>
                    <ChevronDown
                      size={14}
                      strokeWidth={1.5}
                      className={`text-stone-400 transition-transform duration-200 ${
                        openAccordion === id ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {openAccordion === id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="pb-4 text-sm text-stone-600 leading-relaxed">
                          {typeof content === "string" ? (
                            <p>{content}</p>
                          ) : (
                            content
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
