"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../lib/firebase";

export default function LoginContent() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  async function login() {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      setLoading(true);

      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      router.push("/");
    } catch (error) {
      console.error(error);
      alert("Invalid email or password");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#08080b] px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: .5 }}
        className="w-full max-w-md rounded-[30px] border border-purple-500/30 bg-[#0f0b1d] p-8 shadow-[0_0_60px_rgba(168,85,247,.25)]"
      >

        <div className="flex flex-col items-center">

          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-fuchsia-500">
            <span className="text-4xl font-black text-white">
              X
            </span>
          </div>

          <h1 className="mt-6 text-4xl font-black text-white">
            BLACK <span className="text-purple-400">X</span>
          </h1>

          <p className="mt-2 uppercase tracking-[0.4em] text-sm text-purple-400">
            DIGITAL MARKETPLACE
          </p>

          <h2 className="mt-10 text-3xl font-bold text-white">
            Welcome Back
          </h2>

          <p className="mt-2 text-center text-gray-400">
            Sign in to continue your account
          </p>

          <div className="mt-10 w-full">
            <label className="mb-2 block text-sm text-gray-300">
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
                placeholder="Enter your password"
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

            <div className="mt-4 flex justify-end">

              <Link
                href="/forgot-password"
                className="text-sm text-purple-400 hover:text-purple-300"
              >
                Forgot Password?
              </Link>

            </div>

            <button
              onClick={login}
              disabled={loading}
              className="mt-8 w-full rounded-2xl bg-gradient-to-r from-purple-600 to-fuchsia-500 py-4 text-lg font-bold text-white disabled:opacity-50"
            >
              {loading ? "Signing In..." : "Sign In →"}
            </button>
            <div className="my-8 flex items-center gap-4">

              <div className="h-px flex-1 bg-gray-700"></div>

              <span className="text-sm text-gray-400">
                OR
              </span>

              <div className="h-px flex-1 bg-gray-700"></div>

            </div>

            <Link
              href="/signup"
              className="block w-full rounded-2xl border border-purple-500/30 py-4 text-center text-lg font-bold text-white transition hover:bg-purple-600/10"
            >
              Create New Account
            </Link>

            <div className="mt-8 rounded-2xl border border-purple-500/20 bg-[#151223] p-5">

              <div className="flex items-center gap-4">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-600/20 text-3xl">
                  🔒
                </div>

                <div>

                  <h3 className="font-bold text-white">
                    Secure Authentication
                  </h3>

                  <p className="mt-1 text-sm text-gray-400">
                    Your account is protected with Firebase Authentication.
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