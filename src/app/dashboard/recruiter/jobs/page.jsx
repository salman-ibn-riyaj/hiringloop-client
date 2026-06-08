import JobsTable from "@/components/dashboard/JobsTable";
import { getLoggedInRecruiterCompany } from "@/lib/api/companies";
import { getJobs } from "@/lib/api/jobs";


const JobsPage = async () => {
  const company = await getLoggedInRecruiterCompany();
  console.log("Company for recruiter:", company);

  if (!company?._id) {
    return (
      <div className="px-4 py-8 md:px-8">
        <div className="rounded-2xl border border-border bg-surface py-12 text-center text-sm text-muted">
          No recruiter company is linked to this account yet.
        </div>
      </div>
    );
  }

  const jobs = await getJobs(company._id);
  console.log("Jobs fetched for company:", jobs);

  return (
    <div className="px-4 py-8 md:px-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Manage All Jobs</h1>
          <p className="text-sm text-muted">View, update and manage your current job postings.</p>
        </div>
      </div>

      <JobsTable jobs={jobs} />
    </div>
  );
};

export default JobsPage;