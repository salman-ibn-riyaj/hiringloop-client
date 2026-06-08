import JobCard from "@/components/jobs/JobCard";
import JobFilters from "@/components/jobs/JobFilters";
import { getAllJobs } from "@/lib/api/jobs";

const JobsPage = async ({ searchParams }) => {
  const resolvedParams = await searchParams;
  
  // URL থেকে ফিল্টার প্যারামিটারগুলো রিসিভ করা
  const search = resolvedParams?.search || "";
  const category = resolvedParams?.category || "";
  const jobType = resolvedParams?.jobType || "";
  const isRemoteParam = resolvedParams?.isRemote || ""; // এটি string হিসেবে আসবে ("true" অথবা "false")

  // ১. আগের মতই এপিআই থেকে সব ডাটা একবারে নিয়ে আসা
  const allJobs = await getAllJobs();

  // ২. আপনার ডাটা ফরম্যাট অনুযায়ী মাল্টিপল ফিল্ড ফিল্টারিং লজিক
  const filteredJobs = allJobs.filter((job) => {
    
    // টেক্সট সার্চ (Title বা Company Name)
    const matchesSearch = search 
      ? job.title?.toLowerCase().includes(search.toLowerCase()) || 
        job.companyName?.toLowerCase().includes(search.toLowerCase())
      : true;

    // ক্যাটাগরি ফিল্টার ("engineering", "design", ইত্যাদি)
    const matchesCategory = category ? job.category === category : true;

    // জব টাইপ ফিল্টার ("full_time", "part_time", ইত্যাদি)
    const matchesJobType = jobType ? job.jobType === jobType : true;

    // রিমোট ফিল্টার (যেহেতু মঙ্গোডিবিতে Boolean `true`/`false` থাকে, আর URL থেকে String আসে)
    let matchesRemote = true;
    if (isRemoteParam !== "") {
      const isRemoteBoolean = isRemoteParam === "true"; // string কে boolean এ রূপান্তর
      matchesRemote = job.isRemote === isRemoteBoolean;
    }

    // সব শর্ত মিললে তবেই জবটি ফিল্টারড লিস্টে থাকবে
    return matchesSearch && matchesCategory && matchesJobType && matchesRemote;
  });

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="max-w-7xl mx-auto">
        
        <h1 className="text-2xl sm:text-3xl font-semibold text-zinc-900 dark:text-white mb-6 sm:mb-8">
          All Jobs
        </h1>

        {/* ফিল্টার বার */}
        <JobFilters />

        {/* রেজাল্ট গ্রিড */}
        {filteredJobs.length === 0 ? (
          <div className="text-center py-12 text-zinc-500 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800">
            No jobs found matching your criteria.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredJobs.map((job) => (
              <JobCard key={job._id} job={job} />
            ))}
          </div>
        )}
        
      </div>
    </div>
  );
};

export default JobsPage;