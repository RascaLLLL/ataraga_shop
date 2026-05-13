"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function EditorialBanner() {
  return (
    <section className="py-20 lg:py-28 bg-stone-900 text-stone-50">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xs tracking-[0.3em] uppercase text-stone-400 mb-5"
            >
              Our Philosophy
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl lg:text-6xl font-light leading-[1.05] mb-8"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Crafted to
              <br />
              <em className="italic text-stone-400">endure.</em>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-stone-400 leading-relaxed max-w-md mb-8"
            >
              Every ATARAGA piece is made from materials selected for their
              longevity, beauty, and ethical provenance. We work with the finest
              mills in Italy, Scotland, and France — places where craft is a
              living tradition.
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Link
                href="#"
                className="text-xs tracking-[0.2em] uppercase text-stone-300 hover:text-stone-50 transition-colors border-b border-stone-600 hover:border-stone-200 pb-0.5"
              >
                Read Our Story
              </Link>
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-2 gap-px bg-stone-700"
          >
            {[
              { value: "1987", label: "Founded" },
              { value: "100%", label: "Natural Materials" },
              { value: "12", label: "Partner Artisans" },
              { value: "0", label: "Waste Policy" },
            ].map(({ value, label }) => (
              <div
                key={label}
                className="bg-stone-900 p-8 flex flex-col justify-center"
              >
                <p
                  className="text-5xl font-light text-stone-100 mb-2"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {value}
                </p>
                <p className="text-xs tracking-[0.15em] uppercase text-stone-500">
                  {label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
