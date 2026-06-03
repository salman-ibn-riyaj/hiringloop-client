"use client";
import { Description, Label, Radio, RadioGroup } from "@heroui/react";
import { useState } from "react";
import Link from "next/link";

import {
  HiOutlineUser,
  HiOutlineEnvelope,
  HiOutlineLockClosed,
  HiOutlineEye,
  HiOutlineEyeSlash,
} from "react-icons/hi2";
import { signUp } from "@/lib/auth-client";

export default function SignUpPage() {
  // Form States
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("seeker");

  // Status States
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Password Visibility State
  const [showPassword, setShowPassword] = useState(false);

  const handleSignUp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const { data, error: authError } = await signUp.email({
        email,
        password,
        name,
        role,
        callbackURL: "/",
        autoSignIn: false,
      });

      if (authError) {
        setError(
          authError.message || "Something went wrong. Please try again.",
        );
      } else {
        window.location.href = "/";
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
            Create an account
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-white/45">
            Join the AI-native career network platform.
          </p>
        </div>

        {/* ERROR DISPLAY */}
        {error && (
          <div className="mb-5 rounded-xl border border-red-500/20 bg-red-500/10 p-3.5 text-xs text-red-400 text-center">
            {error}
          </div>
        )}

        {/* FORM */}
        <form onSubmit={handleSignUp} className="space-y-4 sm:space-y-5">
          {/* FULL NAME */}
          <div>
            <label className="block text-[11px] font-medium text-white/50 tracking-wider mb-2 uppercase">
              Full Name
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-4 text-white/30 pointer-events-none">
                <HiOutlineUser size={18} />
              </div>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full rounded-xl border border-white/[0.06] bg-black/40 pl-11 pr-4 py-3 text-sm text-white placeholder-white/20 outline-none transition focus:border-[#6C47FF]/60 focus:bg-black/60 focus:ring-1 focus:ring-[#6C47FF]/30"
              />
            </div>
          </div>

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
            <label className="block text-[11px] font-medium text-white/50 tracking-wider mb-2 uppercase">
              Password
            </label>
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

          {/* ROLE */}

          <div className="flex flex-col gap-4">
            <Label>User Role</Label>
            <RadioGroup
              onChange={(value) => setRole(value)}
              defaultValue="seeker"
              name="role"
              orientation="horizontal"
            >
              <Radio value="seeker">
                <Radio.Control>
                  <Radio.Indicator />
                </Radio.Control>
                <Radio.Content>
                  <Label>Seeker</Label>
                </Radio.Content>
              </Radio>
              <Radio value="recruiter">
                <Radio.Control>
                  <Radio.Indicator />
                </Radio.Control>
                <Radio.Content>
                  <Label>Recruiter</Label>
                </Radio.Content>
              </Radio>
            </RadioGroup>
          </div>

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 flex items-center justify-center rounded-xl bg-[#6C47FF] px-4 py-3.5 text-sm font-medium text-white transition hover:bg-[#5b3ae6] disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.99]"
          >
            {loading ? (
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            ) : (
              "Create Account"
            )}
          </button>
        </form>

        {/* TOGGLE LINK */}
        <p className="mt-6 sm:mt-8 text-center text-xs sm:text-sm text-white/40">
          Already have an account?{" "}
          <Link
            href="/auth/signin"
            className="text-[#6C47FF] font-medium transition hover:text-[#8262FF] hover:underline underline-offset-4"
          >
            Sign in
          </Link>
        </p>
      </div>
    </section>
  );
}
