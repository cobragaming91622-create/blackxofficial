"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import BankCardPreview from "./BankCardPreview";
import type { StoreProduct } from "./ProductGrid";

interface ProductCardProps {
  product: StoreProduct;
  index: number;
}

export default function ProductCard({
  product,
  index,
}: ProductCardProps) {
  const router = useRouter();
  const isAvailable = product.available !== false;

  function buyNow() {
    if (!isAvailable) return;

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
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.35,
        delay: index * 0.06,
      }}
      whileHover={{ y: isAvailable ? -3 : 0 }}
      className={`group flex flex-col justify-between overflow-hidden rounded-2xl border bg-[#11131A] shadow-lg transition-colors duration-200 ${
        isAvailable
          ? "border-white/10 hover:border-white/25"
          : "border-red-500/20 opacity-85"
      }`}
    >
      <div>
        {/* Card Top Meta Header */}
        <div className="flex items-center justify-between border-b border-white/10 bg-[#0D0F15] px-5 py-3.5">
          <div className="min-w-0 pr-3">
            <h3 className="truncate text-sm font-semibold text-white sm:text-base">
              {product.name}
            </h3>
            <p className="truncate text-xs text-zinc-400">{product.tier}</p>
          </div>

          {isAvailable ? (
            <span className="shrink-0 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
              Available
            </span>
          ) : (
            <span className="shrink-0 rounded-md border border-red-500/35 bg-red-500/15 px-2.5 py-1 text-[11px] font-semibold text-red-300">
              Unavailable
            </span>
          )}
        </div>

        {/* Visual Preview + Specs */}
        <div className="p-5">
          <div className="overflow-hidden rounded-xl border border-white/10">
            <BankCardPreview
              network={product.network}
              name={product.cardHolder}
              gradient={product.gradient}
              accent={product.accent}
            />
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2.5">
            <div className="rounded-lg border border-white/5 bg-[#0B0D12] px-3 py-2">
              <p className="text-[10px] font-medium tracking-wider text-zinc-500 uppercase">
                Limit
              </p>
              <p className="mt-0.5 text-sm font-semibold text-zinc-100">
                {product.limit}
              </p>
            </div>

            <div className="rounded-lg border border-white/5 bg-[#0B0D12] px-3 py-2">
              <p className="text-[10px] font-medium tracking-wider text-zinc-500 uppercase">
                Expiry
              </p>
              <p className="mt-0.5 text-sm font-semibold text-zinc-100">
                {product.expiry}
              </p>
            </div>

            <div className="rounded-lg border border-white/5 bg-[#0B0D12] px-3 py-2">
              <p className="text-[10px] font-medium tracking-wider text-zinc-500 uppercase">
                Refund
              </p>
              <p className="mt-0.5 text-sm font-semibold text-zinc-100">
                {product.refund}
              </p>
            </div>

            <div className="rounded-lg border border-white/5 bg-[#0B0D12] px-3 py-2">
              <p className="text-[10px] font-medium tracking-wider text-zinc-500 uppercase">
                Delivery
              </p>
              <p className="mt-0.5 text-sm font-semibold text-zinc-100">
                {product.delivery}
              </p>
            </div>

            <div className="rounded-lg border border-white/5 bg-[#0B0D12] px-3 py-2">
              <p className="text-[10px] font-medium tracking-wider text-zinc-500 uppercase">
                Entry Fee
              </p>
              <p className="mt-0.5 text-sm font-bold text-emerald-400">
                ₹{product.price}
              </p>
            </div>

            <div className="rounded-lg border border-white/5 bg-[#0B0D12] px-3 py-2">
              <p className="text-[10px] font-medium tracking-wider text-zinc-500 uppercase">
                Qty
              </p>
              <p className="mt-0.5 text-sm font-semibold text-zinc-100">
                {product.qty}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Action Button */}
      <div className="border-t border-white/10 bg-[#0D0F15] p-4">
        <motion.button
          type="button"
          disabled={!isAvailable}
          whileHover={isAvailable ? { scale: 1.01 } : undefined}
          whileTap={isAvailable ? { scale: 0.99 } : undefined}
          onClick={buyNow}
          className={`w-full rounded-xl py-3 text-sm font-bold transition ${
            isAvailable
              ? "cursor-pointer bg-white text-zinc-950 hover:bg-zinc-200"
              : "cursor-not-allowed bg-zinc-800 text-zinc-400"
          }`}
        >
          {isAvailable ? `Buy Now — ₹${product.price}` : "Unavailable"}
        </motion.button>
      </div>
    </motion.article>
  );
}
