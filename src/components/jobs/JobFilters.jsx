"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export default function JobFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "");
  const [jobType, setJobType] = useState(searchParams.get("jobType") || "");
  const [isRemote, setIsRemote] = useState(searchParams.get("isRemote") || "");

  const handleFilter = () => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (category) params.set("category", category);
    if (jobType) params.set("jobType", jobType);
    if (isRemote) params.set("isRemote", isRemote);

    router.push(`/jobs?${params.toString()}`);
  };

  const handleClear = () => {
    setSearch("");
    setCategory("");
    setJobType("");
    setIsRemote("");
    router.push("/jobs");
  };

  // সুন্দর এবং সেফ সিলেক্ট বক্সের জন্য কমন সিএসএস ক্লাস
  const selectClass = "w-full xl:w-48 bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2.5 text-zinc-100 text-sm focus:outline-none focus:border-blue-500 cursor-pointer h-[44px]";

  return (
    <div className="bg-zinc-950 p-6 rounded-2xl border border-zinc-800 flex flex-col md:grid md:grid-cols-2 xl:flex xl:flex-row gap-5 mb-8 items-end w-full text-white">
      
      {/* Search Input */}
      <div className="w-full xl:flex-1 flex flex-col gap-1.5">
        <label className="text-xs font-medium text-zinc-400">Search Jobs</label>
        <input
          type="text"
          placeholder="Type job title or company..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-zinc-100 text-sm focus:outline-none focus:border-blue-500 h-[44px] placeholder:text-zinc-500"
        />
      </div>

      {/* Category Filter */}
      <div className="w-full xl:w-48 flex flex-col gap-1.5">
        <label className="text-xs font-medium text-zinc-400">Category</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className={selectClass}
        >
          <option value="">All Categories</option>
          <option value="engineering">Engineering</option>
          <option value="design">Design</option>
          <option value="marketing">Marketing</option>
          <option value="finance">Finance</option>
        </select>
      </div>

      {/* Job Type Filter */}
      <div className="w-full xl:w-48 flex flex-col gap-1.5">
        <label className="text-xs font-medium text-zinc-400">Job Type</label>
        <select
          value={jobType}
          onChange={(e) => setJobType(e.target.value)}
          className={selectClass}
        >
          <option value="">All Types</option>
          <option value="full_time">Full Time</option>
          <option value="part_time">Part Time</option>
          <option value="contract">Contract</option>
        </select>
      </div>

      {/* Workplace Filter */}
      <div className="w-full xl:w-48 flex flex-col gap-1.5">
        <label className="text-xs font-medium text-zinc-400">Workplace</label>
        <select
          value={isRemote}
          onChange={(e) => setIsRemote(e.target.value)}
          className={selectClass}
        >
          <option value="">All</option>
          <option value="true">Remote</option>
          <option value="false">On-site</option>
        </select>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2 w-full xl:w-auto justify-end h-[44px] items-center">
        <button 
          onClick={handleFilter} 
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 h-full rounded-xl flex-1 xl:flex-none transition-colors text-sm"
        >
          Search
        </button>
        <button 
          onClick={handleClear} 
          className="bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-medium px-4 h-full rounded-xl transition-colors text-sm"
        >
          Clear
        </button>
      </div>
    </div>
  );
}