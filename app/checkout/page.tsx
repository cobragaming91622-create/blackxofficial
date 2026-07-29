"use client";

import { Suspense } from "react";
import CheckoutCard from "../components/CheckoutCard";

export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6">
      <Suspense fallback={<div className="text-white">Loading...</div>}>
        <CheckoutCard />
      </Suspense>
    </div>
  );
}
