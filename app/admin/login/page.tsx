"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../lib/firebase";

export default function AdminLogin() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const login = async () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      setLoading(true);

      await signInWithEmailAndPassword(auth, email, password);

      router.push("/admin/dashboard");
    } catch (error) {
      alert("Invalid email or password");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-3xl bg-[#151223] border border-purple-500/20 p-8">

        <h1 className="text-3xl font-bold text-white text-center">
          BLACK X Admin
        </h1>

        <p className="text-gray-400 text-center mt-2 mb-8">
          Login to Dashboard
        </p>

        <input
          type="email"
          placeholder="Admin Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-xl bg-[#0F0B1D] border border-purple-500/20 px-4 py-3 text-white mb-4 outline-none"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-xl bg-[#0F0B1D] border border-purple-500/20 px-4 py-3 text-white outline-none"
        />

        <button
          onClick={login}
          disabled={loading}
          className="mt-6 w-full rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-500 py-3 text-white font-bold"
        >
          {loading ? "Signing In..." : "Login"}
        </button>

      </div>
    </div>
  );
}