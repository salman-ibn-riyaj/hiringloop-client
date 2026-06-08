import { getJobById } from "@/lib/api/jobs";
import Image from "next/image";
import Link from "next/link";

const JobDetailPage = async ({ params }) => {
  const { id } = await params;
  const job = await getJobById(id);

  // সেফটি গার্ড: কোনো কারণে ডাটা লোড না হলে ক্র্যাশ এড়ানো
  if (!job) {
    return (
      <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center text-zinc-400 gap-3">
        <h2 className="text-xl font-semibold text-white">Job Details Unavailable</h2>
        <p className="text-sm text-zinc-500">Could not fetch the job details at this moment.</p>
        <Link href="/jobs" className="text-sm text-blue-500 hover:underline mt-2">
          ← Back to All Jobs
        </Link>
      </div>
    );
  }

  const {
    title,
    companyName,
    companyLogo,
    category,
    jobType,
    salaryMin,
    salaryMax,
    currency,
    deadline,
    responsibilities,
    requirements,
    benefits,
    isRemote,
  } = job;

  // জব টাইপ ফরম্যাটার
  const formatJobType = (type) =>
    type === "full_time"
      ? "Full-time"
      : type === "part_time"
        ? "Part-time"
        : type === "contract"
          ? "Contract"
          : type;

  // ডেডলাইন ডেট ফরম্যাটার
  const formatDeadline = (date) =>
    new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  // লোগো না থাকলে কোম্পানির নামের আদ্যক্ষর (Initials) জেনারেট করা
  const initials = companyName
    ?.split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto flex flex-col gap-6">
        
        {/* Back Button */}
        <Link href="/jobs" className="text-sm text-zinc-400 hover:text-white transition w-fit flex items-center gap-1">
          ← Back to Jobs
        </Link>

        {/* Top Header Card */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center gap-4">
            {/* Company Logo / Initials */}
            {companyLogo ? (
              <div className="relative w-16 h-16 rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-950 flex-shrink-0">
                <Image
                  src={companyLogo}
                  alt={companyName}
                  fill
                  className="object-contain p-2"
                />
              </div>
            ) : (
              <div className="w-16 h-16 rounded-2xl bg-blue-950 text-blue-400 border border-blue-900 flex items-center justify-center text-xl font-semibold flex-shrink-0">
                {initials}
              </div>
            )}

            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-white mb-1">{title}</h1>
              <p className="text-zinc-400 text-sm font-medium">{companyName}</p>
            </div>
          </div>

          {/* Action Button - Top Dynamic */}
          <Link href={`/jobs/${id}/apply`} className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-xl transition-colors shadow-lg shadow-blue-600/10 text-center text-sm">
            Apply Now
          </Link>
        </div>

        {/* Main Content & Sidebar Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Column: Job Details */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            
            {/* Responsibilities */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                📋 Responsibilities
              </h2>
              <p className="text-zinc-300 text-sm leading-relaxed whitespace-pre-line">
                {responsibilities || "No specific responsibilities listed."}
              </p>
            </div>

            {/* Requirements */}
            {requirements && (
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
                <h2 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                  🎓 Requirements
                </h2>
                <p className="text-zinc-300 text-sm leading-relaxed whitespace-pre-line">
                  {requirements}
                </p>
              </div>
            )}

            {/* Benefits */}
            {benefits && (
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
                <h2 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                  🎁 Benefits & Perks
                </h2>
                <p className="text-zinc-300 text-sm leading-relaxed whitespace-pre-line">
                  {benefits}
                </p>
              </div>
            )}
          </div>

          {/* Right Column: Meta Info Sidebar */}
          <div className="flex flex-col gap-6">
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex flex-col gap-4">
              <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-1">
                Job Overview
              </h3>

              {/* Workplace */}
              <div className="flex justify-between items-center border-b border-zinc-800/60 pb-3">
                <span className="text-sm text-zinc-400">Workplace</span>
                <span className="text-sm font-medium text-zinc-200">
                  {isRemote ? "🌐 Remote" : "🏢 On-site"}
                </span>
              </div>

              {/* Job Type */}
              <div className="flex justify-between items-center border-b border-zinc-800/60 pb-3">
                <span className="text-sm text-zinc-400">Job Type</span>
                <span className="text-sm font-medium text-zinc-200">
                  {formatJobType(jobType)}
                </span>
              </div>

              {/* Category */}
              <div className="flex justify-between items-center border-b border-zinc-800/60 pb-3">
                <span className="text-sm text-zinc-400">Category</span>
                <span className="text-sm font-medium text-zinc-200 capitalize">
                  {category}
                </span>
              </div>

              {/* Salary */}
              <div className="flex flex-col gap-1 border-b border-zinc-800/60 pb-3">
                <span className="text-sm text-zinc-400">Salary Range</span>
                <span className="text-base font-semibold text-emerald-400">
                  {currency} {Number(salaryMin).toLocaleString()} – {Number(salaryMax).toLocaleString()}
                </span>
              </div>

              {/* Deadline */}
              <div className="flex flex-col gap-1">
                <span className="text-sm text-zinc-400">Application Deadline</span>
                <span className="text-sm font-medium text-rose-400">
                  📅 {formatDeadline(deadline)}
                </span>
              </div>
            </div>

            {/* Bottom Sticky-Ready Button for Mobile Layout */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex flex-col gap-2 text-center lg:hidden">
              <p className="text-xs text-zinc-500">Interested in this position?</p>
              <Link href={`/jobs/${id}/apply`} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-xl transition-colors text-sm">
                Apply Now
              </Link>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default JobDetailPage;