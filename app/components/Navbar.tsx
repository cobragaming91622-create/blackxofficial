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
      className="sticky top-0 z-50 border-b border-purple-500/10 bg-[#09090b]/80 backdrop-blur-xl"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">

        <Link href="/" className="flex items-center gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-fuchsia-500">
            <span className="text-xl font-black text-white">X</span>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.35em] text-purple-400">
              Black
            </p>

            <h1 className="text-lg font-black text-white">
              BLACK X
            </h1>

            {user && (
              <p className="text-xs text-green-400">
                {user.email}
              </p>
            )}
          </div>

        </Link>

        <div className="hidden md:flex items-center gap-5">

          <Link
            href="#cards"
            className="text-sm text-gray-400 hover:text-white"
          >
            Cards
          </Link>

          <Link
            href="#cards"
            className="text-sm text-gray-400 hover:text-white"
          >
            Pricing
          </Link>

          <Link
            href="/my-orders"
            className="text-sm text-gray-400 hover:text-white"
          >
            My Orders
          </Link>
          <Link
            href="/wallet"
            className="rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-500 px-5 py-2 text-sm font-bold text-white"
          >
            Wallet
          </Link>

          {user ? (
            <button
              onClick={logout}
              className="rounded-xl border border-red-500/40 px-5 py-2 text-sm font-bold text-white hover:bg-red-600/20"
            >
              Logout
            </button>
          ) : (
            <Link
              href="/login"
              className="rounded-xl border border-purple-500/30 px-5 py-2 text-sm font-bold text-white hover:bg-purple-600/10"
            >
              Login
            </Link>
          )}

        </div>

        <div className="flex items-center gap-2 md:hidden">

          <Link
            href="/my-orders"
            className="rounded-lg border border-purple-500/30 px-3 py-2 text-xs font-bold text-white"
          >
            Orders
          </Link>

          <Link
            href="/wallet"
            className="rounded-lg bg-purple-600 px-3 py-2 text-xs font-bold text-white"
          >
            Wallet
          </Link>

          {user ? (
            <button
              onClick={logout}
              className="rounded-lg border border-red-500/40 px-3 py-2 text-xs font-bold text-white"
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