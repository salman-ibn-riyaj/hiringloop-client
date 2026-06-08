import Image from "next/image";
import Link from "next/link";

export default function JobCard({ job }) {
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
    isRemote,
  } = job;
  console.log(job, "from job card");

  const formatJobType = (type) =>
    type === "full_time"
      ? "Full-time"
      : type === "part_time"
        ? "Part-time"
        : type;

  const formatDeadline = (date) =>
    new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });

  const initials = companyName
    ?.split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-2xl p-4 sm:p-5 flex flex-col gap-3 sm:gap-4 hover:border-zinc-400 transition-all w-full">
      {/* Company + badge */}
      <div className="flex items-center gap-3">
        {companyLogo ? (
          <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-700 flex-shrink-0">
            <Image
              src={companyLogo}
              alt={companyName}
              fill
              sizes="(max-width: 640px) 40px, 48px"
              className="object-contain"
            />
          </div>
        ) : (
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center text-sm font-medium flex-shrink-0">
            {initials}
          </div>
        )}
        <div className="min-w-0">
          <p className="text-sm text-zinc-500 truncate">{companyName}</p>
          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-md font-medium">
            {formatJobType(jobType)}
          </span>
        </div>
      </div>

      {/* Title + description */}
      <div>
        <h3 className="text-sm sm:text-base font-medium text-zinc-900 dark:text-white mb-1 line-clamp-1">
          {title}
        </h3>
        <p className="text-xs sm:text-sm text-zinc-500 line-clamp-2">
          {responsibilities}
        </p>
      </div>

      {/* Pills */}
      <div className="flex flex-wrap gap-1.5 sm:gap-2">
        <span className="flex items-center gap-1 text-xs px-2.5 sm:px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700">
          📍 {isRemote ? "Remote" : "On-site"}
        </span>
        <span className="flex items-center gap-1 text-xs px-2.5 sm:px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700">
          💰 {currency} {Number(salaryMin).toLocaleString()} –{" "}
          {Number(salaryMax).toLocaleString()}
        </span>
        <span className="flex items-center gap-1 text-xs px-2.5 sm:px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700">
          🗂 {category}
        </span>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-zinc-100 dark:border-zinc-800 pt-3 mt-auto">
        <span className="text-xs text-zinc-400">
          📅 {formatDeadline(deadline)}
        </span>
        <Link
          href={`/jobs/${job._id}`}
          className="text-xs sm:text-sm font-medium text-zinc-800 dark:text-white flex items-center gap-1 hover:opacity-70 transition flex-shrink-0"
        >
          Apply now →
        </Link>
      </div>
    </div>
  );
}
