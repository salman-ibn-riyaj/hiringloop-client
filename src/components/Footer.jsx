"use client";

import Link from "next/link";

import {
  FaFacebookF,
  FaPinterestP,
  FaLinkedinIn,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/5 bg-black text-white">
      {/* Background Glow */}
      <div className="absolute inset-0 opacity-[0.08]">
        <div className="h-full w-full bg-[radial-gradient(circle_at_top,#312e81_0%,transparent_35%)]" />
      </div>

      {/* CONTAINER (এখানে আপনার অরিজিনাল max-w-[1500px] এবং সব প্যাডিং হুবহু এক লাইনে রাখা হয়েছে) */}
      <div className="relative z-10 mx-auto max-w-[1500px] px-4 py-16 sm:px-6 lg:px-10">
        {/* TOP */}
        <div className="grid gap-14 lg:grid-cols-[1.3fr_0.7fr_0.7fr_0.7fr]">
          {/* LEFT */}
          <div className="flex flex-col justify-between">
            <div>
              {/* LOGO */}
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-b from-violet-500 to-indigo-600 shadow-[0_0_25px_rgba(124,58,237,0.35)]">
                  <span className="text-xl font-bold text-white">⌘</span>
                </div>

                <div className="leading-none">
                  <h1 className="text-[20px] font-semibold text-white">
                    Hiring
                  </h1>

                  <h1 className="text-[20px] font-semibold text-white">
                    Loop
                  </h1>
                </div>
              </div>

              {/* TEXT */}
              <p className="mt-8 max-w-85 text-[16px] leading-8 text-white/45">
                The AI-native career platform. Built for people who take their
                work seriously.
              </p>
            </div>

            {/* SOCIAL ICONS */}
            <div className="mt-10 flex items-center gap-4">
              <Link
                href="#"
                className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-white transition hover:bg-[#6C47FF]"
              >
                <FaFacebookF size={18} />
              </Link>

              <Link
                href="#"
                className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#6C47FF] text-white transition hover:scale-105"
              >
                <FaPinterestP size={18} />
              </Link>

              <Link
                href="#"
                className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-white transition hover:bg-[#6C47FF]"
              >
                <FaLinkedinIn size={18} />
              </Link>
            </div>
          </div>

          {/* PRODUCT */}
          <div>
            <h3 className="mb-8 text-[24px] font-medium text-[#6C47FF]">
              Product
            </h3>

            <div className="flex flex-col gap-5">
              <Link
                href="#"
                className="text-[18px] text-white/55 transition hover:text-white"
              >
                Job discovery
              </Link>

              <Link
                href="#"
                className="text-[18px] text-white/55 transition hover:text-white"
              >
                Worker AI
              </Link>

              <Link
                href="#"
                className="text-[18px] text-white/55 transition hover:text-white"
              >
                Companies
              </Link>

              <Link
                href="#"
                className="text-[18px] text-white/55 transition hover:text-white"
              >
                Salary data
              </Link>
            </div>
          </div>

          {/* NAVIGATION */}
          <div>
            <h3 className="mb-8 text-[24px] font-medium text-[#6C47FF]">
              Navigations
            </h3>

            <div className="flex flex-col gap-5">
              <Link
                href="#"
                className="text-[18px] text-white/55 transition hover:text-white"
              >
                Help center
              </Link>

              <Link
                href="#"
                className="text-[18px] text-white/55 transition hover:text-white"
              >
                Career library
              </Link>

              <Link
                href="#"
                className="text-[18px] text-white/55 transition hover:text-white"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* RESOURCES */}
          <div>
            <h3 className="mb-8 text-[24px] font-medium text-[#6C47FF]">
              Resources
            </h3>

            <div className="flex flex-col gap-5">
              <Link
                href="#"
                className="text-[18px] text-white/55 transition hover:text-white"
              >
                Brand Guideline
              </Link>

              <Link
                href="#"
                className="text-[18px] text-white/55 transition hover:text-white"
              >
                Newsroom
              </Link>
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="mt-16 flex flex-col items-center justify-between gap-5 border-t border-white/5 pt-8 text-center lg:flex-row lg:text-left">
          <p className="text-[15px] text-white/40">
            Copyright 2024 — Hiring Loop
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 text-[15px] text-white/40">
            <Link href="#" className="transition hover:text-white">
              Terms & Policy
            </Link>

            <span>-</span>

            <Link href="#" className="transition hover:text-white">
              Privacy Guideline
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}