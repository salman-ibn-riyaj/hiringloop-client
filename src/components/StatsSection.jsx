"use client";

import Image from "next/image";
import {
  HiOutlineBriefcase,
  HiOutlineBuildingOffice2,
  HiOutlineUsers,
  HiOutlineStar,
} from "react-icons/hi2";
import { motion } from "motion/react";

export default function StatsSection() {
  const stats = [
    {
      id: 1,
      icon: <HiOutlineBriefcase size={22} className="text-white/70" />,
      value: "50K",
      label: "Active Jobs",
    },
    {
      id: 2,
      icon: <HiOutlineBuildingOffice2 size={22} className="text-white/70" />,
      value: "12K",
      label: "Companies",
    },
    {
      id: 3,
      icon: <HiOutlineUsers size={22} className="text-white/70" />,
      value: "2M",
      label: "Job Seekers",
    },
    {
      id: 4,
      icon: <HiOutlineStar size={22} className="text-white/70" />,
      value: "97%",
      label: "Satisfaction Rate",
    },
  ];

  return (
    <section className="relative w-full bg-[#030214] text-white overflow-hidden flex flex-col justify-center items-center px-4 py-20 sm:px-6 lg:px-8 min-h-[750px]">
      {/* ১. ডট ব্যাকগ্রাউন্ড ইফেক্ট */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />

      {/* ২. গ্লোব ইমেজ (সেকশনের একদম নিচ থেকে পারফেক্ট পজিশনে) */}
      <div className="absolute inset-x-0 bottom-0 flex justify-center items-end pointer-events-none select-none z-0 translate-y-[45%]">
        <Image
          src="/images/globe.png"
          alt="Globe Background"
          width={1200}
          height={800}
          priority
          className="w-[600px] xs:w-[750px] sm:w-[950px] md:w-[1100px] lg:w-[1250px] max-w-none opacity-90"
        />
      </div>

      {/* মেইন কন্টেন্ট কন্টেইনার */}
      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col items-center">
        {/* হেডিং টেক্সট */}
        <div className="text-center max-w-7xl mx-auto mb-16 sm:mb-24">
          <h2 className="text-xl xs:text-2xl sm:text-2xl lg:text-3xl font-light tracking-wide text-white/90 leading-relaxed font-mono">
            Assisting over{" "}
            <span className="font-bold text-white">15,000 job</span>
            <span className="font-bold text-white">seekers</span>
            <br />
            find their dream positions.
          </h2>

          <motion.p
            animate={{
              scale: [1, 2, 1],
              transition: { duration: 2 },
            }}
            className="text-lg sm:text-xl font-semibold text-white/70 mt-2"
          >
            Remote Jobs
          </motion.p>
          <motion.p
            animate={{
              scale: [1, 2, 1],
              transition: { duration: 2 },
            }}
            className="text-lg sm:text-xl font-semibold text-white/70 mt-2"
          >
            Onsite Jobs
          </motion.p>
        </div>

        {/* স্ট্যাটস কার্ড গ্রিড (১০০% রেসপন্সিভ) */}
        <div className="w-full grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {stats.map((item) => (
            <div
              key={item.id}
              className="relative w-full rounded-[20px] border border-white/[0.05] bg-[#090718]/60 p-6 backdrop-blur-md transition-all duration-300 hover:border-white/10"
            >
              {/* আইকন */}
              <div className="mb-8">{item.icon}</div>

              {/* ভ্যালু / নাম্বার */}
              <h3 className="text-3xl sm:text-[38px] font-bold tracking-tight text-white mb-1">
                {item.value}
              </h3>

              {/* লেবেল */}
              <p className="text-xs sm:text-sm text-white/40 font-light tracking-wide">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
