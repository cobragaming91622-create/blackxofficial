"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";

export default function CheckoutCard() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [tab, setTab] = useState<"qr" | "upi">("qr");

  const price = searchParams.get("price") || "650";
  const cardName = searchParams.get("name") || "Premium Card";
  const category = searchParams.get("category") || "Visa";
  const type = searchParams.get("type") || "product";

  const upiLink = `upi://pay?pa=princecader@ptyes&pn=BLACKX&am=${price}&cu=INR`;

  return (
    <div className="min-h-screen bg-black py-6 px-3 sm:px-6">

      <div className="mx-auto w-full max-w-xl rounded-[24px] border border-purple-500/20 bg-[#0F0B1D] p-4 sm:p-6 shadow-[0_0_40px_rgba(168,85,247,.18)]">

        <div className="mb-6 flex items-start justify-between gap-3">

          <div className="flex items-start gap-3">

            <span className="rounded-full bg-purple-600/20 px-3 py-1 text-xs sm:text-sm font-bold text-purple-400">
              STEP 1/4
            </span>

            <div>

              <h2 className="text-xl sm:text-3xl font-bold text-white leading-tight">
                {type === "fund"
                  ? "Add Funds"
                  : "Secure Acquisition"}
              </h2>

              <p className="mt-1 text-sm sm:text-base text-purple-400">
                {type === "fund"
                  ? "Wallet Recharge"
                  : cardName}
              </p>

              {type !== "fund" && (
                <p className="text-xs sm:text-sm text-gray-500">
                  Category : {category}
                </p>
              )}

            </div>

          </div>

          <button
            onClick={() => router.back()}
            className="h-10 w-10 rounded-full bg-[#1A152A] text-xl text-white"
          >
            ×
          </button>

        </div>

        <p className="text-center text-[11px] sm:text-sm uppercase tracking-[4px] text-gray-500">
          Secure Gateway Settlement Amount
        </p>

        <h1 className="mt-4 text-center text-5xl sm:text-6xl font-bold text-white">
          ₹{price}
        </h1>
        <div className="mt-8 rounded-2xl bg-[#171327] border border-purple-500/10 p-5">

          <p className="mb-4 text-center text-xs sm:text-sm uppercase text-gray-500">
            Have a coupon or promo code?
          </p>

          <div className="flex flex-col sm:flex-row gap-3">

            <input
              placeholder="Enter coupon code"
              className="w-full flex-1 rounded-xl border border-purple-500/20 bg-[#110D20] px-5 py-4 text-white outline-none"
            />

            <button className="w-full sm:w-auto rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-500 px-8 py-4 font-bold text-white">
              APPLY
            </button>

          </div>

        </div>

        <div className="mt-8 grid grid-cols-2 overflow-hidden rounded-2xl border border-purple-500/20">

          <button
            onClick={() => setTab("qr")}
            className={`py-4 text-sm sm:text-lg font-semibold transition ${
              tab === "qr"
                ? "bg-gradient-to-r from-purple-600 to-fuchsia-500 text-white"
                : "bg-[#151223] text-gray-400"
            }`}
          >
            Scan & Pay
          </button>

          <button
            onClick={() => setTab("upi")}
            className={`py-4 text-sm sm:text-lg font-semibold transition ${
              tab === "upi"
                ? "bg-gradient-to-r from-purple-600 to-fuchsia-500 text-white"
                : "bg-[#151223] text-gray-400"
            }`}
          >
            UPI Apps
          </button>

        </div>
        {tab === "qr" ? (

          <div className="mt-8 rounded-3xl border border-purple-500/10 bg-[#151223] p-5 sm:p-8">

            <div className="flex justify-center">

              <Image
                src="/upi-qr.jpg"
                alt="UPI QR"
                width={260}
                height={260}
                className="w-56 sm:w-72 rounded-2xl bg-white p-3 shadow-2xl"
              />

            </div>

            <p className="mt-5 text-center text-sm text-gray-400">
              Scan this QR using any UPI app and complete your payment.
            </p>

          </div>

        ) : (

          <div className="mt-8 space-y-5">

            <div className="rounded-2xl border border-cyan-500/10 bg-[#151223] p-4 text-center">

              <p className="text-sm sm:text-base text-cyan-400">
                Tap any app below to pay ₹{price} instantly.
              </p>

            </div>

            <div className="grid grid-cols-2 gap-4">

              {[
                ["🟢", "Google Pay"],
                ["🟣", "PhonePe"],
                ["🔵", "Paytm"],
                ["🟠", "BHIM UPI"],
                ["🟡", "Amazon Pay"],
                ["⚪", "Other UPI"],
              ].map(([icon, app]) => (

                <a
                  key={app}
                  href={upiLink}
                  className="rounded-2xl border border-purple-500/10 bg-[#151223] p-5 text-center transition hover:border-purple-500"
                >

                  <div className="text-3xl">
                    {icon}
                  </div>

                  <p className="mt-3 text-sm sm:text-base font-semibold text-white">
                    {app}
                  </p>

                  <p className="mt-2 text-xs text-gray-500">
                    PAY NOW →
                  </p>

                </a>

              ))}

            </div>

          </div>

        )}
        <div className="mt-8 rounded-2xl bg-[#171327] p-4 flex items-center justify-between">

          <div>
            <p className="text-xs sm:text-sm text-gray-500">
              PAYMENT AMOUNT
            </p>

            <p className="text-2xl sm:text-3xl font-bold text-purple-400">
              ₹{price}.00
            </p>
          </div>

          <button
            onClick={() =>
              navigator.clipboard.writeText("princecader@ptyes")
            }
            className="rounded-xl border border-purple-500/20 px-4 py-3 text-sm font-semibold text-white hover:bg-purple-600/20"
          >
            COPY UPI
          </button>

        </div>

        <div className="mt-6 flex items-center justify-between rounded-2xl border border-red-500/20 bg-red-500/10 px-5 py-4">

          <span className="text-sm text-red-400">
            Payment Session Active
          </span>

          <span className="font-bold text-red-300">
            15:00
          </span>

        </div>

        <button
          onClick={() =>
            router.push(
              `/verify?price=${encodeURIComponent(price)}&type=${type}&name=${encodeURIComponent(cardName)}&category=${encodeURIComponent(category)}`
            )
          }
          className="mt-8 w-full rounded-2xl bg-gradient-to-r from-purple-600 to-fuchsia-500 py-4 text-lg sm:text-xl font-bold text-white transition hover:opacity-90"
        >
          {type === "fund"
            ? "I Have Paid →"
            : "Verify Transaction →"}
        </button>

      </div>
    </div>
  );
}
