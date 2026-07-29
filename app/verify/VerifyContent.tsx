"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { auth, db } from "@/app/lib/firebase";

import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  where,
} from "firebase/firestore";

export default function VerifyContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const productName =
    searchParams.get("name") || "Premium Card";

  const category =
    searchParams.get("category") || "Visa";

  const amount = Number(
    searchParams.get("price") || 0
  );

  const type =
    searchParams.get("type") || "product";

  const [utr, setUtr] = useState("");

  const [loading, setLoading] =
    useState(false);

  async function submitOrder() {
    const user = auth.currentUser;

    if (!user) {
      alert("Please login first.");
      router.push("/login");
      return;
    }

    const utrValue = utr.trim();

    if (!utrValue) {
      alert("Please enter UTR Number.");
      return;
    }

    if (!/^\d+$/.test(utrValue)) {
      alert("UTR must contain only numbers.");
      return;
    }

    if (utrValue.length < 12) {
      alert("Please enter a valid UTR Number.");
      return;
    }

    setLoading(true);

    try {

      // Duplicate UTR Check
      const q = query(
        collection(db, "orders"),
        where("utr", "==", utrValue)
      );

      const snapshot =
        await getDocs(q);

      if (!snapshot.empty) {
        alert(
          "This UTR has already been used."
        );

        setLoading(false);
        return;
      }
            // User Document
      const userRef = doc(
        db,
        "users",
        user.uid
      );

      const userSnap =
        await getDoc(userRef);

      // First time user
      if (!userSnap.exists()) {

        await setDoc(userRef, {
          uid: user.uid,

          email:
            user.email || "",

          userName:
            user.displayName ||
            "Unknown User",

          blocked: false,

          createdAt:
            serverTimestamp(),
        });

      } else {

        const data =
          userSnap.data();

        if (data.blocked) {

          alert(
            "Your account has been blocked by the admin."
          );

          setLoading(false);

          return;
        }

      }

      // Create Order Reference

      const orderRef =
        doc(
          collection(
            db,
            "orders"
          )
        );

      const orderId =
        `BX-${orderRef.id
          .slice(0, 8)
          .toUpperCase()}`;
                // Save Order

      await setDoc(orderRef, {

        orderId,

        userId: user.uid,

        userName:
          user.displayName ||
          "Unknown User",

        email:
          user.email || "",

        productName,

        category,

        amount,

        type,

        utr: utrValue,

        status: "Pending",

        blocked: false,

        failedAttempts: 0,

        deliveryDetails: "",

        createdAt:
          serverTimestamp(),

      });

      // Success

      router.push(
  `/success?orderId=${orderId}`
);

    } catch (error) {

      console.error(error);

      alert(
        "Something went wrong. Please try again."
      );

    } finally {

      setLoading(false);

    }

  }

  return (

    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-[#050505] via-[#0B0716] to-black px-4 py-10">

      <div className="w-full max-w-md rounded-3xl border border-purple-500/20 bg-[#111]/90 p-8 shadow-[0_0_45px_rgba(168,85,247,.18)]">

        <h1 className="mb-2 text-center text-4xl font-extrabold text-white">
          Verify Payment
        </h1>

        <p className="mb-8 text-center text-gray-400">
          Submit your payment UTR number.
        </p>
                <div className="space-y-5">

          {/* Product */}

          <div>

            <label className="mb-2 block text-sm text-gray-400">
              Product
            </label>

            <div className="rounded-xl border border-purple-500/20 bg-[#171327] p-4 text-lg font-semibold text-white">
              {productName}
            </div>

          </div>

          {/* Category */}

          <div>

            <label className="mb-2 block text-sm text-gray-400">
              Category
            </label>

            <div className="rounded-xl border border-purple-500/20 bg-[#171327] p-4 text-white">
              {category}
            </div>

          </div>

          {/* Amount */}

          <div>

            <label className="mb-2 block text-sm text-gray-400">
              Amount
            </label>

            <div className="rounded-xl border border-green-500/20 bg-green-500/10 p-4 text-3xl font-bold text-green-400">
              ₹{amount}
            </div>

          </div>

          {/* UTR */}

          <div>

            <label className="mb-2 block text-sm text-gray-400">
              UTR Number
            </label>

            <input
              type="text"
              maxLength={30}
              value={utr}
              onChange={(e) =>
                setUtr(
                  e.target.value.replace(
                    /\D/g,
                    ""
                  )
                )
              }
              placeholder="Enter UTR Number"
              className="w-full rounded-xl border border-purple-500/20 bg-[#171327] p-4 text-white outline-none transition focus:border-purple-500"
            />

          </div>
                    {/* Verify Button */}

          <button
            onClick={submitOrder}
            disabled={loading}
            className="w-full rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-500 py-4 text-lg font-bold text-white transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading
              ? "Submitting..."
              : "Verify Payment"}
          </button>

          {/* Footer */}

          <div className="rounded-xl border border-purple-500/20 bg-[#171327] p-4">

            <p className="text-center text-xs leading-6 text-gray-400">
              Your payment will be verified manually by the admin.
              <br />
              Duplicate UTR numbers are not accepted.
              <br />
              After successful verification your order
              will appear in <b>My Orders</b>.
            </p>

          </div>

        </div>

      </div>

    </div>

  );

}