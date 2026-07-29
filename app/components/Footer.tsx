"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="border-t border-purple-neon/10 bg-[#09090b] px-4 py-10 sm:px-6 lg:px-8"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-purple-glow to-purple-deep">
            <span className="text-xs font-black text-white">X</span>
          </div>
          <span className="text-sm font-black tracking-widest text-white">BLACK X</span>
        </div>

        <p className="text-xs text-zinc-600">
          © {new Date().getFullYear()} BLACK X OFFICIAL. Secure digital card platform.
        </p>

        <a
          href="https://t.me/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-semibold text-purple-light transition-colors hover:text-white"
        >
          Telegram Support →
        </a>
      </div>
    </motion.footer>
  );
}
