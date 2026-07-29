"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../lib/firebase";

export default function SignupContent() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  async function signup() {
    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      alert("Account created successfully!");

      router.push("/");
    } catch (error) {
      console.error(error);
      alert("Failed to create account");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#08080b] flex items-center justify-center px-4 py-10">

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md rounded-[32px] border border-purple-500/30 bg-[#0f0b1d] p-8 shadow-[0_0_60px_rgba(168,85,247,.25)]"
      >

        <div className="flex flex-col items-center">

          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-fuchsia-500">
            <span className="text-4xl font-black text-white">X</span>
          </div>

          <h1 className="mt-6 text-4xl font-black text-white">
            BLACK <span className="text-purple-400">X</span>
          </h1>

          <p className="mt-2 text-sm uppercase tracking-[0.4em] text-purple-400">
            CREATE ACCOUNT
          </p>

          <div className="mt-10 w-full">
            <label className="mb-2 block text-sm text-gray-300">
              Full Name
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              className="w-full rounded-2xl border border-purple-500/20 bg-[#151223] px-5 py-4 text-white outline-none focus:border-purple-500"
            />

            <label className="mt-6 mb-2 block text-sm text-gray-300">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full rounded-2xl border border-purple-500/20 bg-[#151223] px-5 py-4 text-white outline-none focus:border-purple-500"
            />

            <label className="mt-6 mb-2 block text-sm text-gray-300">
              Password
            </label>

            <div className="relative">

              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                className="w-full rounded-2xl border border-purple-500/20 bg-[#151223] px-5 py-4 pr-14 text-white outline-none focus:border-purple-500"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xl"
              >
                {showPassword ? "🙈" : "👁️"}
              </button>

            </div>

            <button
              onClick={signup}
              disabled={loading}
              className="mt-8 w-full rounded-2xl bg-gradient-to-r from-purple-600 to-fuchsia-500 py-4 text-lg font-bold text-white disabled:opacity-50"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>
            <div className="my-8 flex items-center gap-4">

              <div className="h-px flex-1 bg-gray-700"></div>

              <span className="text-sm text-gray-400">
                OR
              </span>

              <div className="h-px flex-1 bg-gray-700"></div>

            </div>

            <Link
              href="/login"
              className="block w-full rounded-2xl border border-purple-500/30 py-4 text-center text-lg font-bold text-white transition hover:bg-purple-600/10"
            >
              Already have an account? Sign In
            </Link>

            <div className="mt-8 rounded-2xl border border-purple-500/20 bg-[#151223] p-5">

              <div className="flex items-center gap-4">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-600/20 text-3xl">
                  🛡️
                </div>

                <div>

                  <h3 className="font-bold text-white">
                    Secure Registration
                  </h3>

                  <p className="mt-1 text-sm text-gray-400">
                    Your account is protected using Firebase Authentication.
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </motion.div>

    </div>
  );
}