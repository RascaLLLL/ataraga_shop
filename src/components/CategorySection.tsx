"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CATEGORIES } from "@/lib/data";

export function CategorySection() {
  return (
    <section className="py-20 lg:py-28 bg-stone-100">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="text-xs tracking-[0.25em] uppercase text-stone-400 mb-3">
            Browse By
          </p>
          <h2
            className="text-4xl lg:text-5xl font-light text-stone-900"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Categories
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {CATEGORIES.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
            >
              <Link href={`/category/${cat.slug}`} className="group block">
                <div className="relative overflow-hidden aspect-[4/5] bg-stone-200">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900/70 via-stone-900/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-6">
                    <h3
                      className="text-3xl font-light text-stone-50 mb-1"
                      style={{ fontFamily: "var(--font-cormorant)" }}
                    >
                      {cat.name}
                    </h3>
                    <p className="text-xs text-stone-300 tracking-wider">
                      {cat.productCount} pieces
                    </p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
