"use client";

import { Suspense } from "react";
import OrdersContent from "./OrdersContent";

export default function MyOrdersPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-black text-white">
          Loading...
        </div>
      }
    >
      <OrdersContent />
    </Suspense>
  );
}