"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AddFundsPage() {
  const router = useRouter();
  const [amount, setAmount] = useState("");

  const handleContinue = () => {
    const numericAmount = Number(amount);
    if (!amount || Number.isNaN(numericAmount) || numericAmount <= 0) {
      alert("Please enter a valid amount.");
      return;
    }

    router.push(`/checkout?price=${numericAmount}&type=fund`);
  };

  return (
    <div className="min-h-screen bg-[#090612] px-4 py-10 text-white sm:px-6">
      <div className="mx-auto max-w-xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-purple-400">
              CC ZONE Wallet
            </p>
            <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Add Funds
            </h1>
          </div>

          <Link
            href="/wallet"
            className="rounded-xl border border-white/10 bg-[#12131F] px-4 py-2 text-xs font-semibold text-zinc-300 transition hover:border-purple-500/40 hover:text-white sm:text-sm"
          >
            ← Back to Wallet
          </Link>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#12131F]/90 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
          <label
            htmlFor="fund-amount"
            className="mb-3 block text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400"
          >
            Enter Amount (INR)
          </label>

          <input
            id="fund-amount"
            type="number"
            min="1"
            placeholder="₹100"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-[#0B0C14] p-4 text-lg font-bold text-white outline-none transition focus:border-purple-500"
          />

          <div className="mt-5 grid grid-cols-3 gap-3">
            {[100, 500, 1000].map((amt) => {
              const isSelected = amount === String(amt);
              return (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setAmount(String(amt))}
                  className={`cursor-pointer rounded-xl border py-3 text-sm font-bold transition ${
                    isSelected
                      ? "border-purple-400 bg-purple-600 text-white shadow-[0_0_20px_rgba(168,85,247,0.35)]"
                      : "border-white/10 bg-[#181A28] text-zinc-200 hover:border-purple-500/40 hover:bg-purple-600/20"
                  }`}
                >
                  ₹{amt}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleContinue}
            className="mt-8 w-full cursor-pointer rounded-2xl bg-gradient-to-r from-purple-600 via-violet-500 to-fuchsia-500 py-4 text-base font-extrabold uppercase tracking-[0.12em] text-white shadow-[0_0_30px_rgba(168,85,247,0.4)] transition hover:opacity-95 sm:text-lg"
          >
            Continue →
          </button>
        </div>
      </div>
    </div>
  );
}
