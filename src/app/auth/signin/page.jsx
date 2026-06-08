"use client";

import { useState } from "react";
import Link from "next/link";
import {
  HiOutlineEnvelope,
  HiOutlineLockClosed,
  HiOutlineEye,
  HiOutlineEyeSlash,
  HiOutlineArrowLongRight,
} from "react-icons/hi2";
import { signIn } from "@/lib/auth-client"; // আপনার প্রোজেক্টের Better Auth ক্লায়েন্ট পাথ

export default function SignInPage() {
  // Form States
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Status States
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Password Visibility State
  const [showPassword, setShowPassword] = useState(false);

  const handleSignIn = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // Better Auth ইমেইল সাইন-ইন মেথড
      const { data, error: authError } = await signIn.email({
        email,
        password,
        callbackURL: "/", // লগইন সফল হওয়ার পর ইউজার যেখানে যাবে
      });

      if (authError) {
        setError(
          authError.message || "Invalid email or password. Please try again.",
        );
      }
      
    } catch (err) {
      setError("An unexpected error occurred.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative min-h-screen w-full bg-[#030214] text-white overflow-x-hidden flex flex-col justify-center items-center px-4 py-12 sm:px-6 lg:px-8">
      {/* BACKGROUND DOTS AND GRADIENT GLOW */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[300px] w-[300px] sm:h-[500px] sm:w-[500px] rounded-full bg-[#4F46E5]/10 blur-[100px] sm:blur-[130px] pointer-events-none" />

      {/* AUTH CARD */}
      <div className="relative z-10 w-full max-w-[440px] rounded-[24px] border border-white/[0.06] bg-[#090718]/80 p-6 sm:p-8 backdrop-blur-xl shadow-2xl transition-all duration-300">
        {/* LOGO */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-b from-violet-500 to-indigo-600 shadow-[0_0_20px_rgba(124,58,237,0.3)]">
            <span className="text-lg font-bold text-white">⌘</span>
          </div>
          <span className="text-lg font-semibold tracking-tight">
            Hiring Loop
          </span>
        </div>

        {/* HEADER TEXT */}
        <div className="text-center mb-8">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
            Welcome back
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-white/45">
            Sign in to your AI-native career network account.
          </p>
        </div>

        {/* ERROR DISPLAY */}
        {error && (
          <div className="mb-5 rounded-xl border border-red-500/20 bg-red-500/10 p-3.5 text-xs text-red-400 text-center">
            {error}
          </div>
        )}

        {/* FORM */}
        <form onSubmit={handleSignIn} className="space-y-4 sm:space-y-5">
          {/* EMAIL ADDRESS */}
          <div>
            <label className="block text-[11px] font-medium text-white/50 tracking-wider mb-2 uppercase">
              Email Address
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-4 text-white/30 pointer-events-none">
                <HiOutlineEnvelope size={18} />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full rounded-xl border border-white/[0.06] bg-black/40 pl-11 pr-4 py-3 text-sm text-white placeholder-white/20 outline-none transition focus:border-[#6C47FF]/60 focus:bg-black/60 focus:ring-1 focus:ring-[#6C47FF]/30"
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-[11px] font-medium text-white/50 tracking-wider uppercase">
                Password
              </label>
              {/* ফরগট পাসওয়ার্ড লিঙ্ক (প্রয়োজন হলে ব্যবহার করতে পারেন) */}
              <Link
                href="#"
                className="text-xs text-[#6C47FF] hover:underline underline-offset-2 transition opacity-80 hover:opacity-100"
              >
                Forgot?
              </Link>
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-4 text-white/30 pointer-events-none">
                <HiOutlineLockClosed size={18} />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-white/[0.06] bg-black/40 pl-11 pr-12 py-3 text-sm text-white placeholder-white/20 outline-none transition focus:border-[#6C47FF]/60 focus:bg-black/60 focus:ring-1 focus:ring-[#6C47FF]/30"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 flex items-center pr-4 text-white/30 hover:text-white/60 transition"
              >
                {showPassword ? (
                  <HiOutlineEyeSlash size={18} />
                ) : (
                  <HiOutlineEye size={18} />
                )}
              </button>
            </div>
          </div>

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 flex items-center justify-center rounded-xl bg-[#6C47FF] px-4 py-3.5 text-sm font-medium text-white transition hover:bg-[#5b3ae6] disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.99]"
          >
            {loading ? (
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            ) : (
              <span className="flex items-center gap-2">
                Sign In <HiOutlineArrowLongRight size={16} />
              </span>
            )}
          </button>
        </form>

        {/* TOGGLE LINK */}
        <p className="mt-6 sm:mt-8 text-center text-xs sm:text-sm text-white/40">
          Don&apos;t have an account?{" "}
          <Link
            href="/auth/signup"
            className="text-[#6C47FF] font-medium transition hover:text-[#8262FF] hover:underline underline-offset-4"
          >
            Sign up
          </Link>
        </p>
      </div>
    </section>
  );
}
