"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import BankCardPreview from "./BankCardPreview";
import type { Product } from "./types";

interface ProductCardProps {
  product: Product;
  index: number;
}

export default function ProductCard({
  product,
  index,
}: ProductCardProps) {
  const router = useRouter();

  function buyNow() {
    router.push(
      `/checkout?price=${encodeURIComponent(
        String(product.price)
      )}&name=${encodeURIComponent(
        product.name
      )}&category=${encodeURIComponent(
        product.network
      )}`
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: index * 0.08,
      }}
      whileHover={{ y: -4 }}
      className="glass-panel cyber-glow cyber-glow-hover group flex flex-col overflow-hidden rounded-3xl transition-all duration-300"
    >
      <div className="flex items-center justify-between border-b border-white/5 px-5 py-4">

        <div>
          <h3 className="text-sm font-bold text-white sm:text-base">
            {product.name}
          </h3>

          <p className="mt-0.5 text-xs text-zinc-500">
            {product.tier}
          </p>
        </div>

        <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-[10px] font-bold tracking-wide text-emerald-400 ring-1 ring-emerald-500/20 sm:text-xs">
          Available
        </span>

      </div>

      <div className="p-5">

        <BankCardPreview
          network={product.network}
          name={product.cardHolder}
          gradient={product.gradient}
          accent={product.accent}
        />

        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-white/[0.03] px-3 py-2.5 ring-1 ring-white/5">
            <p className="text-[10px] uppercase tracking-wider text-zinc-500">
              Limit
            </p>

            <p className="mt-0.5 text-sm font-semibold text-white">
              {product.limit}
            </p>
          </div>

          <div className="rounded-xl bg-white/[0.03] px-3 py-2.5 ring-1 ring-white/5">
            <p className="text-[10px] uppercase tracking-wider text-zinc-500">
              Expiry
            </p>

            <p className="mt-0.5 text-sm font-semibold text-white">
              {product.expiry}
            </p>
          </div>

          <div className="rounded-xl bg-white/[0.03] px-3 py-2.5 ring-1 ring-white/5">
            <p className="text-[10px] uppercase tracking-wider text-zinc-500">
              Refund
            </p>

            <p className="mt-0.5 text-sm font-semibold text-white">
              {product.refund}
            </p>
          </div>

          <div className="rounded-xl bg-white/[0.03] px-3 py-2.5 ring-1 ring-white/5">
            <p className="text-[10px] uppercase tracking-wider text-zinc-500">
              Delivery
            </p>

            <p className="mt-0.5 text-sm font-semibold text-white">
              {product.delivery}
            </p>
          </div>

          <div className="rounded-xl bg-white/[0.03] px-3 py-2.5 ring-1 ring-white/5">
            <p className="text-[10px] uppercase tracking-wider text-zinc-500">
              Entry Fee
            </p>

            <p className="mt-0.5 text-sm font-semibold text-purple-400">
              ₹{product.price}
            </p>
          </div>

          <div className="rounded-xl bg-white/[0.03] px-3 py-2.5 ring-1 ring-white/5">
            <p className="text-[10px] uppercase tracking-wider text-zinc-500">
              Qty
            </p>

            <p className="mt-0.5 text-sm font-semibold text-white">
              {product.qty}
            </p>
          </div>

        </div>
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          onClick={buyNow}
          className="mt-5 w-full rounded-2xl bg-gradient-to-r from-purple-glow to-purple-neon py-3.5 text-sm font-bold text-white shadow-[0_0_24px_rgba(168,85,247,0.3)] transition-shadow group-hover:shadow-[0_0_32px_rgba(168,85,247,0.45)]"
        >
          BUY
        </motion.button>

      </div>
    </motion.article>
    );
}