"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/data";

export function CartDrawer() {
  const { isOpen, items, total, itemCount, closeCart, removeItem, updateQuantity } =
    useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-stone-900/40 backdrop-blur-sm"
            onClick={closeCart}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 220 }}
            className="fixed right-0 top-0 bottom-0 z-50 flex w-full max-w-md flex-col bg-stone-50 shadow-2xl"
            aria-label="Shopping cart"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-stone-200">
              <div>
                <h2
                  className="text-xl font-light tracking-widest uppercase"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  Your Bag
                </h2>
                {itemCount > 0 && (
                  <p className="text-xs text-stone-400 tracking-wider mt-0.5">
                    {itemCount} {itemCount === 1 ? "item" : "items"}
                  </p>
                )}
              </div>
              <button
                id="close-cart-button"
                onClick={closeCart}
                aria-label="Close cart"
                className="p-2 text-stone-500 hover:text-stone-900 transition-colors"
              >
                <X size={18} strokeWidth={1.5} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
                  <ShoppingBag size={40} strokeWidth={1} className="text-stone-300" />
                  <div>
                    <p
                      className="text-2xl font-light"
                      style={{ fontFamily: "var(--font-cormorant)" }}
                    >
                      Your bag is empty
                    </p>
                    <p className="text-sm text-stone-400 mt-2">
                      Add pieces you love to get started
                    </p>
                  </div>
                  <button
                    onClick={closeCart}
                    className="mt-4 text-xs tracking-[0.15em] uppercase border-b border-stone-900 text-stone-900 pb-0.5 hover:text-stone-600 hover:border-stone-600 transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  <AnimatePresence mode="popLayout">
                    {items.map((item) => (
                      <motion.div
                        key={`${item.product.id}-${item.size}`}
                        layout
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="flex gap-4"
                      >
                        {/* Image */}
                        <Link
                          href={`/product/${item.product.slug}`}
                          onClick={closeCart}
                          className="shrink-0 w-20 aspect-product bg-stone-100 overflow-hidden"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={item.product.images[0].url}
                            alt={item.product.images[0].alt}
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                          />
                        </Link>

                        {/* Details */}
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="text-[10px] tracking-[0.15em] uppercase text-stone-400">
                                {item.product.brand}
                              </p>
                              <Link
                                href={`/product/${item.product.slug}`}
                                onClick={closeCart}
                                className="text-sm font-medium text-stone-900 hover:text-stone-600 transition-colors line-clamp-2"
                              >
                                {item.product.name}
                              </Link>
                              <p className="text-xs text-stone-500 mt-0.5">
                                Size: {item.size}
                              </p>
                            </div>
                            <button
                              onClick={() =>
                                removeItem(item.product.id, item.size)
                              }
                              aria-label={`Remove ${item.product.name}`}
                              className="ml-2 p-1 text-stone-400 hover:text-stone-900 transition-colors"
                            >
                              <X size={14} strokeWidth={1.5} />
                            </button>
                          </div>

                          {/* Qty + Price */}
                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center gap-2 border border-stone-200">
                              <button
                                aria-label="Decrease quantity"
                                onClick={() =>
                                  updateQuantity(
                                    item.product.id,
                                    item.size,
                                    item.quantity - 1
                                  )
                                }
                                className="p-1.5 text-stone-600 hover:text-stone-900 transition-colors"
                              >
                                <Minus size={12} strokeWidth={1.5} />
                              </button>
                              <span className="text-xs w-6 text-center">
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
                                className="p-1.5 text-stone-600 hover:text-stone-900 transition-colors"
                              >
                                <Plus size={12} strokeWidth={1.5} />
                              </button>
                            </div>
                            <span className="text-sm font-medium text-stone-900">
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
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-stone-200 px-6 py-6 space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-stone-600 tracking-wider uppercase text-xs">
                    Subtotal
                  </span>
                  <span className="font-medium">{formatPrice(total, "USD")}</span>
                </div>
                <p className="text-xs text-stone-400">
                  Shipping and taxes calculated at checkout
                </p>
                <Link
                  href="/cart"
                  onClick={closeCart}
                  className="flex items-center justify-center gap-2 w-full bg-stone-900 text-stone-50 py-4 text-xs tracking-[0.2em] uppercase hover:bg-stone-800 transition-colors"
                >
                  View Cart & Checkout
                  <ArrowRight size={14} strokeWidth={1.5} />
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
