"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ShoppingBag, Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/lib/data";
import { useCart } from "@/context/CartContext";
import { SearchModal } from "./SearchModal";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<string | null>(null);
  const { itemCount, openCart } = useCart();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-stone-50/95 backdrop-blur-md shadow-sm"
            : "bg-transparent"
        }`}
      >
        {/* Top bar */}
        <div className="border-b border-stone-200/60 py-2 text-center text-xs tracking-[0.2em] text-stone-500 uppercase hidden md:block">
          Complimentary shipping on orders over $500
        </div>

        <div className="mx-auto max-w-screen-xl px-6 lg:px-10">
          <div className="flex h-16 items-center justify-between gap-8">
            {/* Left: Navigation */}
            <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
              {NAV_ITEMS.slice(0, 3).map((item) => (
                <div
                  key={item.label}
                  className="relative group"
                  onMouseEnter={() => setActiveNav(item.label)}
                  onMouseLeave={() => setActiveNav(null)}
                >
                  <Link
                    href={item.href}
                    className="text-xs tracking-[0.15em] uppercase text-stone-700 hover:text-stone-900 transition-colors duration-200 luxury-underline py-1"
                  >
                    {item.label}
                  </Link>

                  {item.children && (
                    <AnimatePresence>
                      {activeNav === item.label && (
                        <motion.div
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-0 mt-2 w-44 bg-stone-50 border border-stone-200 shadow-lg py-2"
                        >
                          {item.children.map((child) => (
                            <Link
                              key={child.label}
                              href={child.href}
                              className="block px-4 py-2.5 text-xs tracking-[0.12em] uppercase text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-colors"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </nav>

            {/* Center: Logo */}
            <Link
              href="/"
              className="absolute left-1/2 -translate-x-1/2 text-xl tracking-[0.35em] uppercase font-light text-stone-900 hover:text-gold transition-colors duration-300"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              ATARAGA
            </Link>

            {/* Right: Actions */}
            <div className="flex items-center gap-2 ml-auto">
              {/* Extra nav items (new, sale) */}
              <div className="hidden lg:flex items-center gap-6 mr-4">
                {NAV_ITEMS.slice(3).map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="text-xs tracking-[0.15em] uppercase text-stone-700 hover:text-stone-900 transition-colors luxury-underline"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <button
                id="search-button"
                onClick={() => setIsSearchOpen(true)}
                aria-label="Open search"
                className="p-2 text-stone-700 hover:text-stone-900 transition-colors"
              >
                <Search size={18} strokeWidth={1.5} />
              </button>

              <button
                id="cart-button"
                onClick={openCart}
                aria-label={`Open cart (${itemCount} items)`}
                className="relative p-2 text-stone-700 hover:text-stone-900 transition-colors"
              >
                <ShoppingBag size={18} strokeWidth={1.5} />
                {itemCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-stone-900 text-[9px] text-stone-50 font-medium"
                  >
                    {itemCount > 9 ? "9+" : itemCount}
                  </motion.span>
                )}
              </button>

              <button
                id="mobile-menu-button"
                onClick={() => setIsMobileOpen(true)}
                aria-label="Open mobile menu"
                className="p-2 text-stone-700 hover:text-stone-900 transition-colors lg:hidden"
              >
                <Menu size={18} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-stone-900/40 backdrop-blur-sm"
              onClick={() => setIsMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 250 }}
              className="fixed right-0 top-0 bottom-0 z-50 w-80 bg-stone-50 shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between px-6 h-16 border-b border-stone-200">
                <span
                  className="text-sm tracking-[0.25em] uppercase"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  Menu
                </span>
                <button
                  onClick={() => setIsMobileOpen(false)}
                  aria-label="Close menu"
                  className="p-1 text-stone-600 hover:text-stone-900"
                >
                  <X size={18} strokeWidth={1.5} />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto py-6 px-6">
                {NAV_ITEMS.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="border-b border-stone-100"
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsMobileOpen(false)}
                      className="block py-4 text-sm tracking-[0.15em] uppercase text-stone-700 hover:text-stone-900"
                    >
                      {item.label}
                    </Link>
                    {item.children && (
                      <div className="pl-4 pb-2">
                        {item.children.slice(1).map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            onClick={() => setIsMobileOpen(false)}
                            className="block py-2 text-xs tracking-[0.12em] uppercase text-stone-500 hover:text-stone-700"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
              </nav>

              <div className="p-6 border-t border-stone-200 text-xs text-stone-400 tracking-wider">
                &copy; {new Date().getFullYear()} ATARAGA
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </>
  );
}
