"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative h-dvh min-h-[600px] flex items-end pb-16 lg:pb-20 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1800&q=90"
          alt="ATARAGA luxury fashion hero"
          className="w-full h-full object-cover"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-screen-xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-xs tracking-[0.35em] uppercase text-stone-300 mb-5"
          >
            Spring — Summer 2025
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="text-5xl md:text-7xl lg:text-8xl font-light text-stone-50 mb-6 leading-[0.95]"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Quiet
            <br />
            <em className="italic">Luxury.</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="text-sm text-stone-300 max-w-sm leading-relaxed mb-8"
          >
            Considered pieces for the discerning wardrobe. Crafted in Europe
            from the world&apos;s finest materials.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="flex flex-wrap gap-4"
          >
            <Link
              href="/category/women"
              className="flex items-center gap-2 bg-stone-50 text-stone-900 px-8 py-4 text-xs tracking-[0.2em] uppercase hover:bg-stone-100 transition-colors"
            >
              Shop Women
              <ArrowRight size={12} strokeWidth={2} />
            </Link>
            <Link
              href="/category/men"
              className="flex items-center gap-2 border border-stone-50/60 text-stone-100 px-8 py-4 text-xs tracking-[0.2em] uppercase hover:bg-stone-50/10 transition-colors"
            >
              Shop Men
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 right-10 z-10 hidden lg:flex flex-col items-center gap-2"
      >
        <span className="text-[9px] tracking-[0.3em] uppercase text-stone-400 rotate-90 origin-center translate-y-4">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-px h-12 bg-gradient-to-b from-stone-400 to-transparent"
        />
      </motion.div>
    </section>
  );
}
