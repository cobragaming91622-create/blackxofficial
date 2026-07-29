"use client";

import { motion } from "framer-motion";
import { categories, type Category } from "./types";

export type { Category };

interface CategoryTabsProps {
  active: Category;
  onChange: (category: Category) => void;
}

export default function CategoryTabs({ active, onChange }: CategoryTabsProps) {
  return (
    <div className="glass-panel flex gap-1 overflow-x-auto rounded-2xl p-1.5 sm:gap-2">
      {categories.map((category) => {
        const isActive = active === category;

        return (
          <button
            key={category}
            onClick={() => onChange(category)}
            className={`relative shrink-0 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors sm:px-6 sm:text-sm ${
              isActive ? "text-white" : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="activeTab"
                className="absolute inset-0 rounded-xl bg-purple-neon/20 ring-1 ring-purple-neon/40 shadow-[0_0_20px_rgba(168,85,247,0.2)]"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative">{category}</span>
          </button>
        );
      })}
    </div>
  );
}
