"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function PaymentSuccessPage() {
  const searchParams = useSearchParams();

  const orderId =
    searchParams.get("orderId") || "N/A";

  const date = new Date().toLocaleString();
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-[#050505] via-[#0B0716] to-black px-4">

      <div className="w-full max-w-xl rounded-3xl border border-purple-500/20 bg-[#0F0B1D] p-8 text-center shadow-[0_0_50px_rgba(168,85,247,.25)]">

        <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-r from-green-500 to-emerald-500 text-5xl shadow-[0_0_35px_rgba(34,197,94,.45)]">
          ✅
        </div>

        <h1 className="text-4xl font-extrabold text-white">
          Payment Submitted
        </h1>

        <p className="mt-3 text-gray-400">
          Your payment has been submitted successfully.
          Please wait while our team verifies your payment.
        </p>

        <div className="mt-8 rounded-2xl border border-purple-500/20 bg-[#151223] p-5">
          <p className="text-sm uppercase tracking-widest text-purple-400">
            Order ID
          </p>

          <h2 className="mt-2 break-all text-2xl font-bold text-white">
            {orderId}
          </h2>

          <p className="mt-4 text-sm text-gray-400">
            Submitted On
          </p>

          <p className="mt-1 text-white">
            {date}
          </p>

        </div>
                <div className="mt-8 rounded-2xl border border-yellow-500/20 bg-yellow-500/10 p-5">

          <p className="text-sm uppercase tracking-widest text-yellow-300">
            Current Status
          </p>

          <h2 className="mt-3 text-3xl font-bold text-yellow-400">
            ⏳ Pending Verification
          </h2>

          <p className="mt-4 text-gray-300">
            Our admin team is reviewing your payment.
            Once your payment is verified, your order
            will be marked as <span className="font-bold text-green-400">Completed</span>.
          </p>

        </div>

        <div className="mt-8 rounded-2xl border border-cyan-500/20 bg-cyan-500/10 p-5">

          <h3 className="text-lg font-bold text-cyan-400">
  📊 What&apos;s Next?
</h3>

          <ul className="mt-4 space-y-2 text-left text-gray-300">
            <li>• Payment will be verified by the admin.</li>
            <li>• Your order status will update automatically.</li>
            <li>• Digital product details will appear in <b>My Orders</b>.</li>
          </ul>

        </div>
                <div className="mt-10 space-y-4">

          <Link
            href="/my-orders"
            className="block w-full rounded-2xl bg-gradient-to-r from-purple-600 via-fuchsia-500 to-cyan-500 py-4 text-center text-lg font-bold text-white transition duration-300 hover:scale-[1.02]"
          >
            📦 View My Orders
          </Link>

          <Link
            href="/"
            className="block w-full rounded-2xl border border-purple-500/30 bg-[#151223] py-4 text-center text-lg font-bold text-white transition duration-300 hover:border-purple-400 hover:bg-[#1B1630]"
          >
            🛒 Continue Shopping
          </Link>

        </div>
              </div>

    </div>
  );
}