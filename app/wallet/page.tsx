"use client";

import { useRouter } from "next/navigation";

export default function WalletPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-black p-6">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-4xl font-bold text-white mb-8">
          My Wallet
        </h1>

        <div className="rounded-3xl bg-gradient-to-r from-purple-700 to-fuchsia-600 p-8">

          <p className="text-purple-100 text-lg">
            Available Balance
          </p>

          <h2 className="text-white text-6xl font-bold mt-3">
            ₹0.00
          </h2>

          <button
            onClick={() => router.push("/add-funds")}
            className="mt-8 rounded-2xl bg-white text-black px-8 py-4 font-bold"
          >
            + Add Funds
          </button>

        </div>

        <div className="grid md:grid-cols-3 gap-5 mt-8">

          <div className="rounded-2xl bg-[#151223] p-6">
            <p className="text-gray-400">Pending</p>
            <h3 className="text-yellow-400 text-3xl font-bold mt-2">
              ₹0
            </h3>
          </div>

          <div className="rounded-2xl bg-[#151223] p-6">
            <p className="text-gray-400">Approved</p>
            <h3 className="text-green-400 text-3xl font-bold mt-2">
              ₹0
            </h3>
          </div>

          <div className="rounded-2xl bg-[#151223] p-6">
            <p className="text-gray-400">Rejected</p>
            <h3 className="text-red-400 text-3xl font-bold mt-2">
              ₹0
            </h3>
          </div>

        </div>

      </div>
    </div>
  );
}