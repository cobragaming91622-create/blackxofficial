"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { auth, db } from "../lib/firebase";

import {
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
  Timestamp,
} from "firebase/firestore";

type Order = {
  id: string;
  orderId?: string;

  productName: string;
  category: string;

  amount: number;

  status: "Pending" | "Completed" | "Rejected";

  email: string;

  userId: string;

  userName?: string;

  deliveryDetails?: string;

  blocked?: boolean;

  createdAt?: Timestamp;
};

export default function OrdersContent() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (!user) {
        setOrders([]);
        setLoading(false);
        return;
      }
      const q = query(
  collection(db, "orders"),
  where("userId", "==", user.uid),
  orderBy("createdAt", "desc")
);
      const unsubOrders = onSnapshot(
        q,
        (snapshot) => {
          const data: Order[] = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...(doc.data() as Omit<Order, "id">),
          }));

          setOrders(data);
          setLoading(false);
        },
        (error) => {
          console.error(error);
          setLoading(false);
        }
      );

      return () => unsubOrders();
    });

    return () => unsubscribe();
  }, []);
    if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-[#050505] via-[#0B0716] to-black">
        <div className="text-center">
          <div className="mx-auto h-16 w-16 animate-spin rounded-full border-4 border-purple-600 border-t-transparent"></div>

          <p className="mt-6 text-lg font-semibold text-white">
            Loading Your Orders...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#050505] via-[#0B0716] to-black p-6">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

          <div>
            <h1 className="bg-gradient-to-r from-purple-400 via-fuchsia-500 to-cyan-400 bg-clip-text text-5xl font-extrabold text-transparent">
              MY ORDERS
            </h1>

            <p className="mt-3 text-gray-400">
              Track all your BLACK X purchases
            </p>
          </div>

          <Link
            href="/"
            className="rounded-2xl border border-purple-500/30 bg-[#111]/80 px-6 py-3 font-semibold text-white transition hover:border-purple-500 hover:bg-[#171327]"
          >
            ← Home
          </Link>

        </div>

        {orders.length === 0 ? (

          <div className="rounded-3xl border border-purple-500/20 bg-[#111]/80 p-12 text-center shadow-[0_0_35px_rgba(168,85,247,.15)]">

            <div className="text-7xl">
              📦
            </div>

            <h2 className="mt-6 text-3xl font-bold text-white">
              No Orders Found
            </h2>

            <p className="mt-3 text-gray-400">
              You haven&apos;t placed any orders yet.
            </p>

            <Link
              href="/"
              className="mt-8 inline-block rounded-2xl bg-gradient-to-r from-purple-600 to-fuchsia-500 px-8 py-4 font-bold text-white transition hover:scale-105"
            >
              Shop Now
            </Link>

          </div>

        ) : (

          <div className="space-y-6">

            {orders.map((order) => (
                            <div
                key={order.id}
                className="rounded-3xl border border-purple-500/20 bg-[#111]/80 p-6 shadow-[0_0_35px_rgba(168,85,247,.15)] transition hover:border-purple-500 hover:shadow-[0_0_45px_rgba(168,85,247,.30)]"
              >
                <div className="grid gap-8 lg:grid-cols-2">

                  {/* LEFT SIDE */}

                  <div className="space-y-5">

                    <div>
                      <p className="text-xs uppercase tracking-widest text-purple-400">
                        Order ID
                      </p>

                      <span className="mt-2 inline-block rounded-lg bg-purple-600 px-4 py-2 font-bold text-white">
                        {order.orderId || order.id}
                      </span>
                    </div>

                    <div>
                      <p className="text-gray-400">
                        Product
                      </p>

                      <h2 className="text-3xl font-bold text-white">
                        {order.productName}
                      </h2>
                    </div>

                    <div>
                      <p className="text-gray-400">
                        Category
                      </p>

                      <p className="text-white">
                        {order.category}
                      </p>
                    </div>

                    <div>
                      <p className="text-gray-400">
                        Amount
                      </p>

                      <p className="text-3xl font-bold text-green-400">
                        ₹{order.amount}
                      </p>
                    </div>

                    <div>
                      <p className="text-gray-400">
                        User Name
                      </p>

                      <p className="font-semibold text-cyan-400">
                        {order.userName || "Unknown User"}
                      </p>
                    </div>

                    <div>
                      <p className="text-gray-400">
                        Email
                      </p>

                      <p className="break-all text-white">
                        {order.email}
                      </p>
                    </div>

                    <div>
                      <p className="text-gray-400">
                        Order Time
                      </p>

                      <p className="text-white">
                        {order.createdAt
                          ? order.createdAt.toDate().toLocaleString()
                          : "N/A"}
                      </p>
                    </div>

                  </div>

                  {/* RIGHT SIDE */}

                  <div className="flex flex-col justify-between">

                    <div>

                      <p className="mb-3 text-gray-400">
                        Current Status
                      </p>

                      <span
                        className={`inline-block rounded-full px-6 py-2 text-sm font-bold ${
                          order.status === "Completed"
                            ? "bg-green-600 text-white"
                            : order.status === "Rejected"
                            ? "bg-red-600 text-white"
                            : "bg-yellow-500 text-black"
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                                        {/* Delivery Details */}

                    {order.deliveryDetails && (
                      <div className="mt-8 rounded-2xl border border-green-500/20 bg-green-500/10 p-5">

                        <h3 className="text-lg font-bold text-green-400">
                          📦 Delivery Details
                        </h3>

                        <p className="mt-3 whitespace-pre-wrap text-white">
                          {order.deliveryDetails}
                        </p>

                      </div>
                    )}

                    {/* Block Warning */}

                    {order.blocked && (
                      <div className="mt-6 rounded-2xl border border-red-500/30 bg-red-500/10 p-5">

                        <h3 className="font-bold text-red-400">
                          🚫 Account Blocked
                        </h3>

                        <p className="mt-2 text-sm text-red-200">
                          Your account has been blocked by the administrator.
                          Please contact support for more information.
                        </p>

                      </div>
                    )}

                  </div>

                </div>

              </div>
                          ))}

          </div>

        )}

      </div>

    </div>

  );
}