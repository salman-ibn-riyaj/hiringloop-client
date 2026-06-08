"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@heroui/react";
import { Menu, X } from "lucide-react";
import { authClient } from "@/lib/auth-client";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const { data: session } = authClient.useSession();
  const user = session?.user;
  console.log("Current User:", user);

  const handleSignOut = async () => {
    await authClient.signOut();
  };

  return (
    <header className="w-full bg-[#0b0b0f]">
      <div className="relative overflow-hidden">
        {/* Background Blur */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#2b2b40,transparent_35%),radial-gradient(circle_at_top_right,#1f1f2f,transparent_30%)] opacity-70" />

        {/* NAVBAR */}
        <nav className="relative z-20 mx-auto flex max-w-[1500px] items-center justify-between px-4 py-5 sm:px-6 lg:px-10">
          {/* LEFT SIDE */}
          <div className="flex items-center gap-3">
            {/* Logo */}
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-b from-violet-500 to-indigo-600 shadow-[0_0_25px_rgba(124,58,237,0.35)] sm:h-11 sm:w-11">
              <span className="text-xl font-bold text-white">⌘</span>
            </div>

            {/* Text */}
            <div className="leading-none">
              <h1 className="text-[17px] font-semibold tracking-[-0.3px] text-white sm:text-[19px]">
                Hero
              </h1>

              <h1 className="text-[17px] font-semibold tracking-[-0.3px] text-white sm:text-[19px]">
                Loop
              </h1>
            </div>
          </div>

          {/* DESKTOP MENU */}
          <div className="hidden items-center rounded-[28px] border border-white/5 bg-[#17171d]/90 px-4 py-2 shadow-[0_8px_30px_rgba(0,0,0,0.35)] backdrop-blur-xl lg:flex">
            {/* Links */}
            <div className="flex items-center gap-8 px-4 xl:gap-12">
              <Link
                href="/jobs"
                className="text-[15px] font-medium text-white/90 transition hover:text-white xl:text-[17px]"
              >
                Browse Jobs
              </Link>

              <Link
                href="#"
                className="text-[15px] font-medium text-white/90 transition hover:text-white xl:text-[17px]"
              >
                Company
              </Link>

              <Link
                href="#"
                className="text-[15px] font-medium text-white/90 transition hover:text-white xl:text-[17px]"
              >
                Pricing
              </Link>
            </div>

            {/* Divider */}
            <div className="mx-4 h-7 w-px bg-white/10" />

            {/* Sign In */}

            {user ? (
              <>
                <p>Hi! {user?.name}</p>
                <Button onClick={handleSignOut} variant="ghost">
                  Sign Out
                </Button>
              </>
            ) : (
              <Link
                href="/auth/signin"
                className="mr-4 text-[15px] font-medium text-[#7c5cff] transition hover:text-[#9a84ff] xl:text-[17px]"
              >
                Sign In
              </Link>
            )}

            {/* Button */}
            <Link href="/auth/signup">
              <Button
                radius="full"
                className="h-[50px] bg-white px-7 text-[15px] font-semibold text-black shadow-lg transition hover:scale-[1.02] xl:h-[58px] xl:px-9 xl:text-[17px]"
              >
                Get Started
              </Button>
            </Link>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#17171d] text-white transition hover:bg-[#202028] lg:hidden"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

        {/* MOBILE MENU */}
        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out lg:hidden ${
            isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="relative z-10 px-4 pb-5">
            <div className="rounded-3xl border border-white/5 bg-[#17171d]/95 p-5 shadow-[0_8px_30px_rgba(0,0,0,0.35)] backdrop-blur-xl">
              <div className="flex flex-col gap-5">
                <Link
                  href="/jobs"
                  className="text-[16px] font-medium text-white/90 transition hover:text-white"
                  onClick={() => setIsOpen(false)}
                >
                  Browse Jobs
                </Link>

                <Link
                  href="#"
                  className="text-[16px] font-medium text-white/90 transition hover:text-white"
                  onClick={() => setIsOpen(false)}
                >
                  Company
                </Link>

                <Link
                  href="#"
                  className="text-[16px] font-medium text-white/90 transition hover:text-white"
                  onClick={() => setIsOpen(false)}
                >
                  Pricing
                </Link>

                <div className="h-px w-full bg-white/10" />

                <Link
                  href="/auth/signin"
                  className="text-[16px] font-medium text-[#7c5cff]"
                  onClick={() => setIsOpen(false)}
                >
                  Sign In
                </Link>

                <Link href="/auth/signup">
                  <Button
                    radius="full"
                    className="h-13 w-full bg-white text-[16px] font-semibold text-black"
                  >
                    Get Started
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
