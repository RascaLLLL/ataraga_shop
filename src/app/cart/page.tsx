"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, ShoppingBag, ArrowRight, ArrowLeft } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/data";

export default function CartPage() {
  const { items, total, itemCount, removeItem, updateQuantity, clearCart } =
    useCart();

  const shipping = total >= 500 ? 0 : 35;
  const grandTotal = total + shipping;

  if (items.length === 0) {
    return (
      <div className="pt-24 min-h-dvh flex flex-col items-center justify-center gap-6 px-6">
        <ShoppingBag size={48} strokeWidth={0.8} className="text-stone-300" />
        <div className="text-center">
          <h1
            className="text-4xl font-light text-stone-900 mb-3"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Your bag is empty
          </h1>
          <p className="text-stone-400 text-sm">
            Explore our collection and find pieces you love.
          </p>
        </div>
        <Link
          href="/category/women"
          className="flex items-center gap-2 mt-4 bg-stone-900 text-stone-50 px-8 py-4 text-xs tracking-[0.2em] uppercase hover:bg-stone-800 transition-colors"
        >
          Continue Shopping
          <ArrowRight size={12} strokeWidth={2} />
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-dvh pb-20">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-10 py-10">
        {/* Header */}
        <div className="mb-10">
          <h1
            className="text-4xl lg:text-5xl font-light text-stone-900 mb-2"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Your Bag
          </h1>
          <p className="text-sm text-stone-400">
            {itemCount} {itemCount === 1 ? "item" : "items"}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 xl:gap-20">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="border-t border-stone-200">
              <AnimatePresence mode="popLayout">
                {items.map((item) => (
                  <motion.div
                    key={`${item.product.id}-${item.size}`}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                    className="flex gap-6 py-8 border-b border-stone-100"
                  >
                    {/* Image */}
                    <Link
                      href={`/product/${item.product.slug}`}
                      className="shrink-0 w-28 md:w-32 aspect-product bg-stone-100 overflow-hidden"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.product.images[0].url}
                        alt={item.product.images[0].alt}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </Link>

                    {/* Details */}
                    <div className="flex flex-1 flex-col justify-between min-w-0">
                      <div className="flex justify-between gap-4">
                        <div>
                          <p className="text-[10px] tracking-[0.2em] uppercase text-stone-400 mb-1">
                            {item.product.brand}
                          </p>
                          <Link
                            href={`/product/${item.product.slug}`}
                            className="text-base text-stone-900 hover:text-stone-600 transition-colors"
                          >
                            {item.product.name}
                          </Link>
                          <p className="text-xs text-stone-500 mt-1">
                            Size: {item.size}
                          </p>
                        </div>
                        <button
                          onClick={() => removeItem(item.product.id, item.size)}
                          aria-label={`Remove ${item.product.name}`}
                          className="shrink-0 p-1 text-stone-400 hover:text-stone-900 transition-colors h-fit"
                        >
                          <X size={14} strokeWidth={1.5} />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-4">
                        {/* Quantity */}
                        <div className="flex items-center gap-0 border border-stone-200">
                          <button
                            aria-label="Decrease quantity"
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.size,
                                item.quantity - 1
                              )
                            }
                            className="p-2.5 text-stone-600 hover:text-stone-900 hover:bg-stone-50 transition-colors"
                          >
                            <Minus size={12} strokeWidth={1.5} />
                          </button>
                          <span className="text-sm w-8 text-center">
                            {item.quantity}
                          </span>
                          <button
                            aria-label="Increase quantity"
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.size,
                                item.quantity + 1
                              )
                            }
                            className="p-2.5 text-stone-600 hover:text-stone-900 hover:bg-stone-50 transition-colors"
                          >
                            <Plus size={12} strokeWidth={1.5} />
                          </button>
                        </div>

                        {/* Price */}
                        <span className="font-medium text-stone-900">
                          {formatPrice(
                            item.product.price * item.quantity,
                            item.product.currency
                          )}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-between mt-4">
              <Link
                href="/category/women"
                className="flex items-center gap-2 text-xs tracking-[0.12em] uppercase text-stone-500 hover:text-stone-900 transition-colors"
              >
                <ArrowLeft size={12} strokeWidth={1.5} />
                Continue Shopping
              </Link>
              <button
                onClick={clearCart}
                className="text-xs text-stone-400 hover:text-stone-900 transition-colors underline"
              >
                Clear bag
              </button>
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-stone-100 p-6 lg:p-8 sticky top-24">
              <h2
                className="text-2xl font-light text-stone-900 mb-6"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                Order Summary
              </h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm text-stone-600">
                  <span>Subtotal</span>
                  <span>{formatPrice(total, "USD")}</span>
                </div>
                <div className="flex justify-between text-sm text-stone-600">
                  <span>Shipping</span>
                  <span>
                    {shipping === 0 ? (
                      <span className="text-stone-500">Complimentary</span>
                    ) : (
                      formatPrice(shipping, "USD")
                    )}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-stone-400">
                    Add {formatPrice(500 - total, "USD")} more for free shipping
                  </p>
                )}
              </div>

              <div className="flex justify-between font-medium text-stone-900 text-base border-t border-stone-200 pt-4 mb-6">
                <span>Total</span>
                <span>{formatPrice(grandTotal, "USD")}</span>
              </div>

              {/* Promo code */}
              <div className="mb-6">
                <div className="flex border border-stone-300 bg-stone-50">
                  <input
                    type="text"
                    placeholder="Promo code"
                    aria-label="Promo code"
                    className="flex-1 bg-transparent px-4 py-3 text-sm text-stone-700 outline-none placeholder:text-stone-400"
                  />
                  <button
                    type="button"
                    className="px-4 text-xs tracking-[0.1em] uppercase text-stone-500 hover:text-stone-900 transition-colors"
                  >
                    Apply
                  </button>
                </div>
              </div>

              <button
                id="checkout-button"
                className="w-full flex items-center justify-center gap-2 bg-stone-900 text-stone-50 py-4 text-xs tracking-[0.2em] uppercase hover:bg-stone-800 transition-colors"
              >
                Proceed to Checkout
                <ArrowRight size={12} strokeWidth={2} />
              </button>

              <div className="mt-4 flex flex-col gap-1.5">
                {[
                  "Secure SSL checkout",
                  "Free returns within 30 days",
                  "Authenticity guaranteed",
                ].map((t) => (
                  <p key={t} className="text-[10px] text-stone-400 tracking-wide text-center">
                    {t}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
