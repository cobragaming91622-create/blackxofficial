"use client";

import { motion } from "framer-motion";

interface BankCardPreviewProps {
  network: string;
  name: string;
  gradient: string;
  accent: string;
}

export default function BankCardPreview({
  network,
  name,
  gradient,
  accent,
}: BankCardPreviewProps) {
  return (
    <motion.div
      whileHover={{ rotateY: 4, rotateX: -2 }}
      transition={{ duration: 0.3 }}
      className={`relative aspect-[1.586/1] w-full overflow-hidden rounded-2xl bg-gradient-to-br ${gradient} p-4 shadow-[0_20px_40px_rgba(0,0,0,0.45)] ring-1 ring-white/10 sm:p-5`}
      style={{ transformStyle: "preserve-3d" }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.12),transparent_50%)]" />
      <div className={`absolute -right-8 -top-8 h-32 w-32 rounded-full ${accent} opacity-20 blur-2xl`} />

      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-start justify-between">
          <div className="h-8 w-11 rounded-md bg-gradient-to-br from-yellow-200/80 to-yellow-500/60 shadow-inner sm:h-9 sm:w-12" />
          <span className="rounded-full bg-black/20 px-2 py-0.5 text-[10px] font-bold tracking-wider text-white/90 uppercase backdrop-blur-sm sm:text-xs">
            {network}
          </span>
        </div>

        <div>
          <p className="font-mono text-sm tracking-[0.25em] text-white/90 sm:text-base">
            •••• •••• •••• 4829
          </p>
          <div className="mt-3 flex items-end justify-between">
            <div>
              <p className="text-[9px] tracking-widest text-white/50 uppercase sm:text-[10px]">
                Card Holder
              </p>
              <p className="text-xs font-semibold text-white sm:text-sm">{name}</p>
            </div>
            <div className="text-right">
              <p className="text-[9px] tracking-widest text-white/50 uppercase sm:text-[10px]">
                Valid Thru
              </p>
              <p className="font-mono text-xs text-white sm:text-sm">09/28</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
