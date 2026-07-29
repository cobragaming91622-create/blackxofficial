"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import CategoryTabs from "./CategoryTabs";
import ProductCard from "./ProductCard";
import { products } from "./products";
import type { Category } from "./types";

export default function ProductGrid() {
  const [activeCategory, setActiveCategory] = useState<Category>("Visa");
  const filtered = products.filter((p) => p.category === activeCategory);

  return (
    <section id="cards" className="relative px-4 pb-24 pt-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="mb-2 text-xs font-semibold tracking-[0.3em] text-purple-light uppercase">
              Card Marketplace
            </p>
            <h1 className="neon-text text-3xl font-black text-white sm:text-4xl lg:text-5xl">
              Premium Digital Cards
            </h1>
            <p className="mt-3 max-w-xl text-sm text-zinc-400 sm:text-base">
              Instantly provision verified cards with enterprise-grade security and
              real-time delivery.
            </p>
          </div>

          <div className="flex gap-3">
            {[
              { label: "Live Cards", value: "240+" },
              { label: "Avg Delivery", value: "< 2m" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="glass-panel rounded-2xl px-4 py-3 text-center sm:px-5"
              >
                <p className="text-lg font-black text-purple-light sm:text-xl">
                  {stat.value}
                </p>
                <p className="text-[10px] tracking-wider text-zinc-500 uppercase sm:text-xs">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8"
        >
          <CategoryTabs active={activeCategory} onChange={setActiveCategory} />
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3"
          >
            {filtered.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
