"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddFundsPage() {
  const router = useRouter();

  const [amount, setAmount] = useState("");

  return (
    <div className="min-h-screen bg-black p-6">
      <div className="max-w-xl mx-auto">

        <h1 className="text-4xl font-bold text-white mb-8">
          Add Funds
        </h1>

        <div className="rounded-3xl bg-[#151223] p-8">

          <p className="text-gray-400 mb-3">
            Enter Amount
          </p>

          <input
            type="number"
            placeholder="₹100"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full rounded-2xl bg-[#1A1630] p-4 text-white outline-none"
          />

          <div className="grid grid-cols-3 gap-3 mt-5">

            {[100, 500, 1000].map((amt) => (
              <button
                key={amt}
                onClick={() => setAmount(String(amt))}
                className="rounded-xl bg-[#1A1630] py-3 text-white hover:bg-purple-600"
              >
                ₹{amt}
              </button>
            ))}

          </div>

          <button
            onClick={() => {
              if (!amount) {
                alert("Enter Amount");
                return;
              }

              router.push(`/checkout?price=${amount}&type=fund`);
            }}
            className="mt-8 w-full rounded-2xl bg-gradient-to-r from-purple-600 to-fuchsia-500 py-4 text-white text-xl font-bold"
          >
            Continue
          </button>

        </div>

      </div>
    </div>
  );
}