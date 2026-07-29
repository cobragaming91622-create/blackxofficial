"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import {
  collection,
  query,
  orderBy,
  onSnapshot,
  doc,
  updateDoc,
  getDoc,
  setDoc,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";


import {
  auth,
  db,
} from "../../lib/firebase";

import {
  onAuthStateChanged,
  signOut,
} from "firebase/auth";

type Order = {
  id: string;

  orderId?: string;

  productName: string;
  category: string;
  amount: number;

  utr: string;

  email: string;
  userId: string;

  userName?: string;

  status: string;

  blocked?: boolean;

  failedAttempts?: number;

  deliveryDetails?: string;

  createdAt?: Timestamp;
};

export default function Dashboard() {
  const router = useRouter();

  const [orders, setOrders] =
    useState<Order[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  const [processing, setProcessing] =
    useState("");

  const [delivery, setDelivery] =
    useState<Record<string, string>>({});

  useEffect(() => {
    const unsub = onAuthStateChanged(
      auth,
      (user) => {
        if (!user) {
          router.replace("/admin/login");
          return;
        }

        if (
          user.email !==
          "cobragaming91622@gmail.com"
        ) {
          alert("Access Denied");
          router.replace("/");
          return;
        }

        const q = query(
          collection(db, "orders"),
          orderBy(
            "createdAt",
            "desc"
          )
        );

        const unsubscribe =
          onSnapshot(
            q,
            (snapshot) => {
              const data: Order[] =
                snapshot.docs.map(
                  (docSnap) => ({
                    id: docSnap.id,
                    ...(docSnap.data() as Omit<
                      Order,
                      "id"
                    >),
                  })
                );

              setOrders(data);
              setLoading(false);
            }
          );

        return unsubscribe;
      }
    );

    return () => unsub();
  }, [router]);

  async function logout() {
    await signOut(auth);
    router.push("/admin/login");
  }

  async function updateStatus(
    id: string,
    status: string
  ) {
    await updateDoc(
      doc(db, "orders", id),
      {
        status,
      }
    );
  }

  async function sendDetails(
    id: string
  ) {
    await updateDoc(
      doc(db, "orders", id),
      {
        status: "Completed",

        deliveryDetails:
          delivery[id] || "",
      }
    );

    setDelivery((prev) => ({
      ...prev,
      [id]: "",
    }));
  }

  async function toggleBlock(
    order: Order
  ) {
    setProcessing(order.userId);

    try {
      const userRef = doc(
        db,
        "users",
        order.userId
      );

      const snap =
        await getDoc(userRef);

      if (!snap.exists()) {
        await setDoc(userRef, {
          blocked: true,
          updatedAt:
            serverTimestamp(),
        });

        return;
      }

      const blocked =
        snap.data().blocked ||
        false;

      await updateDoc(userRef, {
        blocked: !blocked,
        updatedAt:
          serverTimestamp(),
      });
    } finally {
      setProcessing("");
    }
  }

  const filteredOrders =
    useMemo(() => {
      const value =
        search.toLowerCase();

      return orders.filter(
        (order) => {
          return (
            order.orderId
              ?.toLowerCase()
              .includes(value) ||

            order.userName
              ?.toLowerCase()
              .includes(value) ||

            order.email
              ?.toLowerCase()
              .includes(value) ||

            order.productName
              ?.toLowerCase()
              .includes(value) ||

            order.utr
              ?.toLowerCase()
              .includes(value)
          );
        }
      );
    }, [orders, search]);

  const pending = orders.filter(
    (o) =>
      o.status === "Pending"
  ).length;

  const completed =
    orders.filter(
      (o) =>
        o.status ===
        "Completed"
    ).length;

  const rejected =
    orders.filter(
      (o) =>
        o.status ===
        "Rejected"
    ).length;
      if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#050505]">
        <div className="text-center">
          <div className="mx-auto h-16 w-16 animate-spin rounded-full border-4 border-purple-600 border-t-transparent"></div>

          <p className="mt-6 text-lg font-semibold text-white">
            Loading BLACK X Dashboard...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#050505] via-[#0B0716] to-black">

      <div className="mx-auto max-w-7xl px-6 py-10">

        {/* Header */}

        <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <h1 className="bg-gradient-to-r from-purple-400 via-fuchsia-500 to-cyan-400 bg-clip-text text-5xl font-extrabold text-transparent">
              BLACK X ADMIN
            </h1>

            <p className="mt-3 text-gray-400">
              Premium Control Panel
            </p>

          </div>

          <button
            onClick={logout}
            className="rounded-xl bg-red-600 px-6 py-3 font-bold text-white transition hover:scale-105 hover:bg-red-700"
          >
            Logout
          </button>

        </div>

        {/* Stats */}

        <div className="mb-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">

          <div className="rounded-2xl border border-purple-500/20 bg-[#111]/80 p-6 shadow-[0_0_35px_rgba(168,85,247,.15)]">

            <p className="text-gray-400">
              Total Orders
            </p>

            <h2 className="mt-3 text-5xl font-bold text-white">
              {orders.length}
            </h2>

          </div>

          <div className="rounded-2xl border border-yellow-500/20 bg-yellow-500/10 p-6">

            <p className="text-yellow-300">
              Pending
            </p>

            <h2 className="mt-3 text-5xl font-bold text-yellow-400">
              {pending}
            </h2>

          </div>

          <div className="rounded-2xl border border-green-500/20 bg-green-500/10 p-6">

            <p className="text-green-300">
              Completed
            </p>

            <h2 className="mt-3 text-5xl font-bold text-green-400">
              {completed}
            </h2>

          </div>

          <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-6">

            <p className="text-red-300">
              Rejected
            </p>

            <h2 className="mt-3 text-5xl font-bold text-red-400">
              {rejected}
            </h2>

          </div>

        </div>

        {/* Search */}

        <div className="mb-10">

          <input
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            placeholder="Search Order ID, User, Email, Product or UTR..."
            className="w-full rounded-2xl border border-purple-500/20 bg-[#111] p-4 text-white outline-none focus:border-purple-500"
          />

        </div>

        {/* Orders */}

        <div className="space-y-8">

          {filteredOrders.length === 0 ? (

            <div className="rounded-2xl border border-gray-800 bg-[#111] p-16 text-center text-gray-400">

              No Orders Found

            </div>

          ) : (

            filteredOrders.map((order) => (
                            <div
                key={order.id}
                className="rounded-3xl border border-purple-500/20 bg-[#111]/80 p-6 shadow-[0_0_35px_rgba(168,85,247,.12)] transition hover:border-purple-500 hover:shadow-[0_0_45px_rgba(168,85,247,.35)]"
              >
                <div className="grid gap-8 lg:grid-cols-2">

                  {/* LEFT */}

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
                        {order.userName || "Not Available"}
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
                        User ID
                      </p>

                      <p className="break-all text-sm text-gray-400">
                        {order.userId}
                      </p>

                    </div>

                    <div>

                      <p className="text-gray-400">
                        UTR Number
                      </p>

                      <p className="font-mono text-xl text-yellow-400">
                        {order.utr}
                      </p>

                    </div>

                    <div>

                      <p className="text-gray-400">
                        Order Time
                      </p>

                      <p className="text-white">
                        {order.createdAt?.toDate?.().toLocaleString() ||
                          "N/A"}
                      </p>

                    </div>

                  </div>

                  {/* RIGHT */}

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

                    <div className="mt-6">

                      <p className="mb-2 text-gray-400">
                        Delivery Details
                      </p>

                      <textarea
                        rows={6}
                        value={
                          delivery[order.id] ??
                          order.deliveryDetails ??
                          ""
                        }
                        onChange={(e) =>
                          setDelivery((prev) => ({
                            ...prev,
                            [order.id]:
                              e.target.value,
                          }))
                        }
                        placeholder="Enter delivery details..."
                        className="w-full rounded-xl border border-gray-700 bg-black p-4 text-white outline-none focus:border-purple-500"
                      />

                    </div>
                                        {/* Action Buttons */}

                    <div className="mt-8 flex flex-wrap gap-3">

                      <button
                        onClick={() =>
                          updateStatus(
                            order.id,
                            "Pending"
                          )
                        }
                        className="rounded-xl bg-yellow-500 px-5 py-3 font-bold text-black transition hover:scale-105 hover:bg-yellow-400"
                      >
                        ⏳ Pending
                      </button>

                      <button
                        onClick={() =>
                          updateStatus(
                            order.id,
                            "Completed"
                          )
                        }
                        className="rounded-xl bg-green-600 px-5 py-3 font-bold text-white transition hover:scale-105 hover:bg-green-700"
                      >
                        ✅ Complete
                      </button>

                      <button
                        onClick={() =>
                          updateStatus(
                            order.id,
                            "Rejected"
                          )
                        }
                        className="rounded-xl bg-red-600 px-5 py-3 font-bold text-white transition hover:scale-105 hover:bg-red-700"
                      >
                        ❌ Reject
                      </button>

                      <button
                        onClick={() =>
                          sendDetails(order.id)
                        }
                        className="rounded-xl bg-blue-600 px-5 py-3 font-bold text-white transition hover:scale-105 hover:bg-blue-700"
                      >
                        📦 Send Details
                      </button>

                      <button
                        disabled={
                          processing ===
                          order.userId
                        }
                        onClick={() =>
                          toggleBlock(order)
                        }
                        className={`rounded-xl px-5 py-3 font-bold text-white transition hover:scale-105 ${
                          order.blocked
                            ? "bg-green-600 hover:bg-green-700"
                            : "bg-red-700 hover:bg-red-800"
                        }`}
                      >
                        {processing ===
                        order.userId
                          ? "Please Wait..."
                          : order.blocked
                          ? "✅ Unblock User"
                          : "🚫 Block User"}
                      </button>

                    </div>

                  </div>

                </div>

              </div>
                          ))
          )}

        </div>

      </div>

    </div>
  );
}