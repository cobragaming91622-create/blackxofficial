"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-purple-500/15 bg-[#090612]/90 py-8 text-zinc-400 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
        {/* CC ZONE Footer Brand */}
        <Link href="/" className="group flex items-center gap-2.5 select-none">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-purple-400/35 bg-gradient-to-br from-purple-600/30 via-fuchsia-500/15 to-[#0d0a18] text-xs font-black text-white shadow-[0_0_16px_rgba(168,85,247,0.2)] transition group-hover:border-purple-400/70">
            CC
          </div>
          <span className="text-sm font-black tracking-[0.08em] text-white">
            CC{" "}
            <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-purple-300 bg-clip-text text-transparent">
              ZONE
            </span>
          </span>
        </Link>

        {/* Copyright Text */}
        <p className="text-center text-xs text-zinc-400">
          © 2026 CC ZONE OFFICIAL. Secure virtual card platform.
        </p>

        {/* Support Links */}
        <div className="flex items-center gap-4 text-xs font-medium">
          <a
            href="https://t.me/blackxcarder07"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-300 transition hover:text-purple-300"
          >
            Telegram Support →
          </a>
          <a
            href="https://www.instagram.com/ccqueen070?jplx=c2R4NXh3M3hncGU="
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-300 transition hover:text-pink-300"
          >
            Instagram DM →
          </a>
        </div>
      </div>
    </footer>
  );
}
