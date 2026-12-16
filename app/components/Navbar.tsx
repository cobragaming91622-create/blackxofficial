"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { auth } from "../lib/firebase";
import { onAuthStateChanged, signOut, User } from "firebase/auth";

export default function Navbar() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  const logout = async () => {
    await signOut(auth);
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="sticky top-0 z-50 border-b border-purple-500/15 bg-[#090612]/85 backdrop-blur-xl"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
        {/* CC ZONE Logo */}
        <Link href="/" className="group flex items-center gap-3 select-none">
          <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-purple-400/35 bg-gradient-to-br from-purple-600/30 via-fuchsia-500/15 to-[#0d0a18] shadow-[0_0_22px_rgba(168,85,247,0.25)] transition duration-200 group-hover:border-purple-400/70 group-hover:shadow-[0_0_28px_rgba(168,85,247,0.45)]">
            <svg
              viewBox="0 0 32 32"
              className="h-6 w-6"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M13.5 9.5C11.5 8.5 8.5 9.2 7.5 11.8C6.5 14.4 7.3 18.2 9.5 20.5C11.4 22.5 13.8 22.8 15.8 21.8"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M24.5 10.5C22.7 9 19.8 9.2 18.2 11.4C16.6 13.6 17 17.5 19 20C20.8 22.2 23.4 22.7 25.2 21.5"
                stroke="#C084FC"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <circle cx="24.5" cy="8.5" r="1.9" fill="#E879F9" />
            </svg>
          </div>

          <div className="leading-tight">
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-purple-400">
              Virtual Cards
            </p>

            <h1 className="text-lg font-black tracking-[0.06em] text-white sm:text-xl">
              CC{" "}
              <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-purple-300 bg-clip-text text-transparent">
                ZONE
              </span>
            </h1>

            {user && (
              <p className="max-w-[180px] truncate text-[11px] text-emerald-400 sm:max-w-none">
                {user.email}
              </p>
            )}
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 md:flex">
          <Link
            href="#marketplace-cards"
            className="text-sm font-medium text-zinc-400 transition hover:text-white"
          >
            Cards
          </Link>

          <Link
            href="#marketplace-cards"
            className="text-sm font-medium text-zinc-400 transition hover:text-white"
          >
            Pricing
          </Link>

          <Link
            href="/my-orders"
            className="text-sm font-medium text-zinc-400 transition hover:text-white"
          >
            My Orders
          </Link>

          <Link
            href="/wallet"
            className="rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-500 px-5 py-2 text-sm font-bold text-white shadow-[0_0_20px_rgba(168,85,247,0.3)] transition hover:opacity-95"
          >
            Wallet
          </Link>

          {user ? (
            <button
              onClick={logout}
              className="cursor-pointer rounded-xl border border-red-500/40 px-5 py-2 text-sm font-bold text-white transition hover:bg-red-600/20"
            >
              Logout
            </button>
          ) : (
            <Link
              href="/login"
              className="rounded-xl border border-purple-500/35 px-5 py-2 text-sm font-bold text-white transition hover:bg-purple-600/15"
            >
              Login
            </Link>
          )}
        </div>

        {/* Mobile Navigation */}
        <div className="flex items-center gap-2 md:hidden">
          <Link
            href="/my-orders"
            className="rounded-lg border border-purple-500/30 px-3 py-2 text-xs font-bold text-white"
          >
            Orders
          </Link>

          <Link
            href="/wallet"
            className="rounded-lg bg-gradient-to-r from-purple-600 to-fuchsia-500 px-3 py-2 text-xs font-bold text-white"
          >
            Wallet
          </Link>

          {user ? (
            <button
              onClick={logout}
              className="cursor-pointer rounded-lg border border-red-500/40 px-3 py-2 text-xs font-bold text-white"
            >
              Logout
            </button>
          ) : (
            <Link
              href="/login"
              className="rounded-lg border border-purple-500/30 px-3 py-2 text-xs font-bold text-white"
            >
              Login
            </Link>
          )}
        </div>
      </nav>
    </motion.header>
  );
}
