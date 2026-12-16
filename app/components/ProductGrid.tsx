"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../lib/firebase";
import CategoryTabs from "./CategoryTabs";
import ProductCard from "./ProductCard";
import { products as defaultProducts } from "./products";
import type { Category, Product } from "./types";

export interface StoreProduct extends Omit<Product, "price"> {
  price: string;
  available?: boolean;
}

export default function ProductGrid() {
  const [activeCategory, setActiveCategory] = useState<Category>("Visa");
  const [overrides, setOverrides] = useState<
    Record<string, Partial<StoreProduct>>
  >({});

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "cards"),
      (snapshot) => {
        const nextMap: Record<string, Partial<StoreProduct>> = {};
        snapshot.docs.forEach((docSnap) => {
          nextMap[docSnap.id] = docSnap.data() as Partial<StoreProduct>;
        });
        setOverrides(nextMap);
      },
      (err) => {
        console.error("Live cards sync error:", err);
      }
    );

    return () => unsubscribe();
  }, []);

  const mergedProducts: StoreProduct[] = useMemo(() => {
    return defaultProducts.map((item) => {
      const ov = overrides[String(item.id)];
      const resolvedPrice =
        ov?.price !== undefined && String(ov.price).trim() !== ""
          ? String(ov.price)
          : String(item.price);

      return {
        ...item,
        price: resolvedPrice,
        cardHolder:
          typeof ov?.cardHolder === "string" && ov.cardHolder.trim()
            ? ov.cardHolder
            : item.cardHolder,
        available: typeof ov?.available === "boolean" ? ov.available : true,
      };
    });
  }, [overrides]);

  const filtered = mergedProducts.filter((p) => p.category === activeCategory);

  const scrollToMarketplace = () => {
    const el = document.getElementById("marketplace-cards");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative overflow-hidden bg-[#090612] text-white">
      {/* Subtle Ambient Purple/Teal Glow Background */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_15%,rgba(168,85,247,0.18),transparent_55%),radial-gradient(circle_at_80%_70%,rgba(20,184,166,0.10),transparent_50%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:44px_44px]" />

      {/* 1. HERO SECTION (CC ZONE Style) */}
      <section className="relative mx-auto flex max-w-4xl flex-col items-center px-4 pt-14 pb-16 text-center sm:px-6 sm:pt-20">
        {/* Top Badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center rounded-full border border-purple-500/35 bg-purple-950/35 px-5 py-2 text-[11px] font-semibold tracking-[0.26em] text-purple-300 uppercase backdrop-blur-md"
        >
          SECURE ASYMMETRIC NETWORK
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.06 }}
          className="mt-7 text-4xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-6xl"
        >
          <span className="block">
            CC <span className="text-purple-400">ZONE</span>
          </span>
          <span className="mt-1 block text-3xl sm:text-5xl lg:text-[54px]">
            The Most Trusted
          </span>
          <span className="block text-3xl sm:text-5xl lg:text-[54px]">
            Premium Virtual Card
          </span>
          <span className="block text-3xl sm:text-5xl lg:text-[54px]">
            Platform
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12 }}
          className="mt-6 max-w-xl text-sm leading-relaxed text-zinc-300/85 sm:text-lg"
        >
          Secure. Instant. Global. Built for professionals who demand
          reliability without compromise.
        </motion.p>

        {/* Primary CTA Button */}
        <motion.button
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.18 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={scrollToMarketplace}
          className="mt-8 w-full max-w-md cursor-pointer rounded-full bg-gradient-to-r from-purple-600 via-violet-500 to-purple-500 px-8 py-4 text-sm font-bold tracking-[0.16em] text-white uppercase shadow-[0_0_35px_rgba(168,85,247,0.45)] transition hover:shadow-[0_0_45px_rgba(168,85,247,0.65)] sm:text-base"
        >
          EXPLORE MARKETPLACE →
        </motion.button>

        {/* Glass Stats Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.24 }}
          className="mt-12 w-full max-w-lg rounded-3xl border border-white/10 bg-[#121624]/80 p-7 shadow-2xl backdrop-blur-xl sm:p-8"
        >
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                2000+
              </p>
              <p className="mt-1.5 text-[11px] font-semibold tracking-[0.18em] text-zinc-400 uppercase">
                CARDS SELL
              </p>
            </div>

            <div>
              <p className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                INSTANT
              </p>
              <p className="mt-1.5 text-[11px] font-semibold tracking-[0.18em] text-zinc-400 uppercase">
                VERIFICATION SLA
              </p>
            </div>
          </div>

          <div className="mt-7 border-t border-white/10 pt-6">
            <p className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              99.99%
            </p>
            <p className="mt-1.5 text-[11px] font-semibold tracking-[0.18em] text-zinc-400 uppercase">
              UPTIME NETWORK
            </p>
          </div>
        </motion.div>
      </section>

      {/* 2. MARKETPLACE CARDS SECTION */}
      <section
        id="marketplace-cards"
        className="relative mx-auto max-w-7xl px-4 pb-20 pt-6 sm:px-6 lg:px-8"
      >
        <div className="mb-7 flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center">
          <CategoryTabs active={activeCategory} onChange={setActiveCategory} />

          <p className="text-xs font-medium text-zinc-400">
            Showing{" "}
            <span className="font-semibold text-purple-300">
              {filtered.length}
            </span>{" "}
            {activeCategory} cards
          </p>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
          >
            {filtered.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* 3. VERIFY YOUR PAYMENT / SECURING & PROVISIONING PIPELINE */}
      <section className="relative mx-auto max-w-xl px-4 pb-24 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="rounded-3xl border border-white/10 bg-[#12131F]/90 p-6 shadow-[0_0_50px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:p-8"
        >
          {/* Top Progress Indicator Bars */}
          <div className="flex items-center justify-center gap-2.5">
            <span className="h-1 w-9 rounded-full bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.8)]" />
            <span className="h-1 w-9 rounded-full bg-white/15" />
            <span className="h-1 w-9 rounded-full bg-white/15" />
          </div>

          {/* Center Payment Receipt / Terminal Icon */}
          <div className="mt-8 flex justify-center">
            <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-purple-500/10 ring-1 ring-white/5">
              <div className="relative flex flex-col items-center">
                {/* Receipt Paper */}
                <div className="-mb-2 w-12 rounded-t-md bg-zinc-100 px-1.5 py-2 text-center shadow-md">
                  <div className="text-[7px] font-black tracking-wider text-zinc-900">
                    PAYMENT
                  </div>
                  <div className="mt-0.5 text-[5px] font-bold tracking-widest text-emerald-600">
                    VERIFIED
                  </div>
                </div>
                {/* Dark Reader Base */}
                <div className="flex h-10 w-14 items-center justify-center rounded-xl border border-white/15 bg-[#191B26] shadow-lg">
                  <span className="h-1.5 w-1.5 rounded-full bg-purple-400 shadow-[0_0_8px_#c084fc]" />
                </div>
              </div>
            </div>
          </div>

          {/* Section Title */}
          <div className="mt-6 text-center">
            <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Verify Your Payment
            </h2>
            <p className="mt-2 text-[11px] font-semibold tracking-[0.22em] text-zinc-400 uppercase">
              SECURING &amp; PROVISIONING PIPELINE
            </p>
          </div>

          {/* 3 Pipeline Step Cards */}
          <div className="mt-7 space-y-3.5">
            {/* Step 1 */}
            <button
              type="button"
              onClick={scrollToMarketplace}
              className="group flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#171926]/90 p-4 text-left transition hover:border-purple-500/40 hover:bg-[#1c1f30]"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-500/15 text-purple-300">
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.8}
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2.5" />
                    <path d="M3 10h18" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-white sm:text-base">
                    1. Buy A Card
                  </h3>
                  <p className="truncate text-xs text-zinc-400">
                    Select card tier &amp; initiate UPI payment
                  </p>
                </div>
              </div>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/5 text-xs text-zinc-400 transition group-hover:bg-purple-500/20 group-hover:text-white">
                →
              </span>
            </button>

            {/* Step 2 */}
            <a
              href="/my-orders"
              className="group flex w-full items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#171926]/90 p-4 text-left transition hover:border-fuchsia-500/40 hover:bg-[#1c1f30]"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-fuchsia-500/30 bg-fuchsia-500/15 text-fuchsia-300">
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.8}
                  >
                    <path d="M4 8a2 2 0 012-2h2l1.5-2h5L16 6h2a2 2 0 012 2v10a2 2 0 01-2 2H6a2 2 0 01-2-2V8z" />
                    <circle cx="12" cy="13" r="3" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-white sm:text-base">
                    2. Send Screenshot
                  </h3>
                  <p className="truncate text-xs text-zinc-400">
                    Share your payment receipt &amp; UTR with Admin
                  </p>
                </div>
              </div>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/5 text-xs text-zinc-400 transition group-hover:bg-fuchsia-500/20 group-hover:text-white">
                →
              </span>
            </a>

            {/* Step 3 */}
            <a
              href="/my-orders"
              className="group flex w-full items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#171926]/90 p-4 text-left transition hover:border-cyan-500/40 hover:bg-[#1c1f30]"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/15 text-cyan-300">
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.8}
                  >
                    <path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3z" />
                    <path
                      d="M9.5 12l1.8 1.8 3.5-3.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-white sm:text-base">
                    3. Admin Verification
                  </h3>
                  <p className="truncate text-xs text-zinc-400">
                    Admin verifies &amp; instantly delivers card details
                  </p>
                </div>
              </div>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/5 text-xs text-zinc-400 transition group-hover:bg-cyan-500/20 group-hover:text-white">
                →
              </span>
            </a>
          </div>

          {/* Bottom Support Buttons */}
          <div className="mt-7 grid grid-cols-1 gap-3 border-t border-white/10 pt-6 sm:grid-cols-2">
            <a
              href="https://t.me/blackxcarder07"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl border border-sky-500/25 bg-[#151824] px-4 py-3 text-xs font-semibold text-zinc-200 transition hover:border-sky-400/50 hover:text-white sm:text-sm"
            >
              <svg
                className="h-4 w-4 text-sky-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  d="M21 3L3 10.5l6.5 2.5L18 7l-6.5 7.5L14 21l7-18z"
                  strokeLinejoin="round"
                />
              </svg>
              Telegram Support
            </a>

            <a
              href="https://www.instagram.com/ccqueen070?jplx=c2R4NXh3M3hncGU="
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl border border-pink-500/25 bg-[#151824] px-4 py-3 text-xs font-semibold text-zinc-200 transition hover:border-pink-400/50 hover:text-white sm:text-sm"
            >
              <svg
                className="h-4 w-4 text-pink-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
              Instagram DM
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
