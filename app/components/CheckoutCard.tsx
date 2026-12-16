"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../lib/firebase";

export default function CheckoutCard() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [tab, setTab] = useState<"qr" | "upi">("qr");
  const [copied, setCopied] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(15 * 60);

  // Live QR & UPI from Firestore ("settings/payment")
  const [qrSrc, setQrSrc] = useState<string>("/fampay-qr.png");
  const [upiId, setUpiId] = useState<string>("princecader@ptyes");

  const price = searchParams.get("price") || "650";
  const cardName = searchParams.get("name") || "Premium Card";
  const category = searchParams.get("category") || "Visa";
  const type = searchParams.get("type") || "product";

  const upiLink = `upi://pay?pa=${encodeURIComponent(
    upiId
  )}&pn=CC%20ZONE&am=${encodeURIComponent(price)}&cu=INR`;

  useEffect(() => {
    const unsubscribe = onSnapshot(
      doc(db, "settings", "payment"),
      (docSnap) => {
        if (docSnap.exists()) {
          const data = docSnap.data();
          if (typeof data.qrImage === "string" && data.qrImage.trim()) {
            setQrSrc(data.qrImage.trim());
          }
          if (typeof data.upiId === "string" && data.upiId.trim()) {
            setUpiId(data.upiId.trim());
          }
        }
      },
      (err) => {
        console.error("Live payment settings sync error:", err);
      }
    );

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const seconds = String(secondsLeft % 60).padStart(2, "0");

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen w-full bg-[#090612] px-3 py-6 text-white sm:px-6">
      <div className="mx-auto w-full max-w-xl rounded-3xl border border-white/10 bg-[#12131F]/95 p-5 shadow-[0_0_50px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:p-7">
        {/* Top Header */}
        <div className="mb-6 flex items-start justify-between gap-3 border-b border-white/10 pb-5">
          <div className="flex items-start gap-3">
            <span className="mt-1 rounded-full border border-purple-500/35 bg-purple-600/20 px-3 py-1 text-xs font-bold tracking-wider text-purple-300">
              STEP 1/4
            </span>

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-zinc-400">
                CC ZONE Gateway
              </p>
              <h2 className="mt-0.5 text-xl font-extrabold leading-tight text-white sm:text-2xl">
                {type === "fund" ? "Add Funds" : "Secure Acquisition"}
              </h2>

              <p className="mt-1 text-sm font-medium text-purple-300">
                {type === "fund" ? "Wallet Recharge" : cardName}
              </p>

              {type !== "fund" && (
                <p className="mt-0.5 text-xs text-zinc-400">
                  Category: <span className="text-zinc-200">{category}</span>
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => router.back()}
            aria-label="Close checkout"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-[#191B29] text-xl text-zinc-300 transition hover:border-white/25 hover:text-white"
          >
            ×
          </button>
        </div>

        {/* Settlement Amount */}
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-400">
            Secure Gateway Settlement Amount
          </p>

          <h1 className="mt-2.5 text-5xl font-black tracking-tight text-white sm:text-6xl">
            ₹{price}
          </h1>
        </div>

        {/* Coupon Box */}
        <div className="mt-7 rounded-2xl border border-white/10 bg-[#171928] p-4 sm:p-5">
          <p className="mb-3 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-400">
            Have a coupon or promo code?
          </p>

          <div className="flex flex-col gap-2.5 sm:flex-row">
            <input
              placeholder="Enter coupon code"
              className="w-full flex-1 rounded-xl border border-white/10 bg-[#0D0E17] px-4 py-3 text-sm text-white outline-none transition focus:border-purple-500"
            />

            <button
              type="button"
              className="w-full cursor-pointer rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-500 px-6 py-3 text-sm font-bold tracking-wider text-white transition hover:opacity-95 sm:w-auto"
            >
              APPLY
            </button>
          </div>
        </div>

        {/* Payment Method Tabs */}
        <div className="mt-6 grid grid-cols-2 rounded-2xl border border-white/10 bg-[#171928] p-1">
          <button
            type="button"
            onClick={() => setTab("qr")}
            className={`cursor-pointer rounded-xl py-3 text-sm font-bold transition sm:text-base ${
              tab === "qr"
                ? "bg-gradient-to-r from-purple-600 to-fuchsia-500 text-white shadow-md"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            Scan &amp; Pay
          </button>

          <button
            type="button"
            onClick={() => setTab("upi")}
            className={`cursor-pointer rounded-xl py-3 text-sm font-bold transition sm:text-base ${
              tab === "upi"
                ? "bg-gradient-to-r from-purple-600 to-fuchsia-500 text-white shadow-md"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            UPI Apps
          </button>
        </div>

        {/* Tab Content */}
        {tab === "qr" ? (
          <div className="mt-6 rounded-3xl border border-white/10 bg-[#171928] p-5 sm:p-7">
            <div className="flex justify-center">
              <div className="rounded-2xl border border-amber-200/30 bg-[#f7d88b] p-3 shadow-[0_12px_35px_rgba(0,0,0,0.45)]">
                <img
                  src={qrSrc}
                  alt="CC ZONE UPI QR"
                  className="h-56 w-56 rounded-xl object-contain sm:h-64 sm:w-64"
                />
              </div>
            </div>

            <p className="mt-5 text-center text-xs leading-relaxed text-zinc-300 sm:text-sm">
              Scan this QR using any UPI app (FamPay, GPay, PhonePe, Paytm) and
              pay <span className="font-bold text-white">₹{price}</span>.
            </p>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/10 p-3.5 text-center">
              <p className="text-xs font-medium text-cyan-300 sm:text-sm">
                Tap any app below to pay ₹{price} instantly.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3.5">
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
                  className="rounded-2xl border border-white/10 bg-[#171928] p-4 text-center transition hover:border-purple-500/50 hover:bg-[#1d2033]"
                >
                  <div className="text-2xl sm:text-3xl">{icon}</div>
                  <p className="mt-2.5 text-sm font-semibold text-white">
                    {app}
                  </p>
                  <p className="mt-1 text-[11px] font-semibold tracking-wider text-purple-300">
                    PAY NOW →
                  </p>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Payment Amount & Copy UPI */}
        <div className="mt-6 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#171928] p-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              Payment Amount
            </p>
            <p className="mt-0.5 text-2xl font-extrabold text-purple-300 sm:text-3xl">
              ₹{price}.00
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopyUpi}
            className="cursor-pointer rounded-xl border border-purple-500/30 bg-purple-500/10 px-4 py-3 text-xs font-bold tracking-wider text-white transition hover:bg-purple-600/25 sm:text-sm"
          >
            {copied ? "COPIED ✓" : "COPY UPI"}
          </button>
        </div>

        {/* Active Session Countdown */}
        <div className="mt-4 flex items-center justify-between rounded-2xl border border-red-500/25 bg-red-500/10 px-5 py-3.5">
          <span className="text-xs font-semibold text-red-300 sm:text-sm">
            Payment Session Active
          </span>

          <span className="font-mono text-sm font-bold text-red-200 sm:text-base">
            {minutes}:{seconds}
          </span>
        </div>

        {/* Proceed to Verification */}
        <button
          type="button"
          onClick={() =>
            router.push(
              `/verify?price=${encodeURIComponent(
                price
              )}&type=${encodeURIComponent(type)}&name=${encodeURIComponent(
                cardName
              )}&category=${encodeURIComponent(category)}`
            )
          }
          className="mt-6 w-full cursor-pointer rounded-2xl bg-gradient-to-r from-purple-600 via-violet-500 to-fuchsia-500 py-4 text-base font-extrabold tracking-wide text-white shadow-[0_0_30px_rgba(168,85,247,0.35)] transition hover:opacity-95 sm:text-lg"
        >
          {type === "fund" ? "I Have Paid →" : "Verify Transaction →"}
        </button>
      </div>
    </div>
  );
}
