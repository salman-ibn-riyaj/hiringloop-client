"use client";

import { Eye, Pencil, TrashBin } from "@gravity-ui/icons";
import { useRouter } from "next/navigation";

const STATUS_STYLES = {
  active: "bg-green-500/15 text-green-400 border border-green-500/30",
  inactive: "bg-zinc-500/15 text-zinc-400 border border-zinc-500/30",
  closed: "bg-red-500/15 text-red-400 border border-red-500/30",
};

export default function JobsTable({ jobs }) {
  console.log("Rendering JobsTable with jobs:", jobs);
  const router = useRouter();

  async function handleDelete(id) {
    if (!confirm("Are you sure you want to delete this job?")) return;
    await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/jobs/${id}`, {
      method: "DELETE",
    });
    router.refresh();
  }

  if (!jobs?.length) {
    return (
      <div className="rounded-2xl border border-border bg-surface py-16 text-center text-sm text-muted">
        No jobs posted yet.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-surface">
      <table className="w-full min-w-[640px] text-sm">
        <thead>
          <tr className="border-b border-border text-left text-xs font-medium text-muted">
            <th className="px-5 py-3">Job Title</th>
            <th className="px-5 py-3">Type / Category</th>
            <th className="px-5 py-3">Location</th>
            <th className="px-5 py-3">Status</th>
            <th className="px-5 py-3">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {jobs.map((job) => (
            <tr key={job._id} className="transition-colors hover:bg-surface-secondary">
              {/* Job Title */}
              <td className="px-5 py-4 font-medium">{job.title}</td>

              {/* Type / Category */}
              <td className="px-5 py-4">
                <span className="block font-semibold capitalize">
                  {job.jobType?.replace("_", "-")}
                </span>
                <span className="text-xs capitalize text-muted">{job.category}</span>
              </td>

              {/* Location */}
              <td className="px-5 py-4 text-muted">
                {job.isRemote ? "Remote" : job.city}
              </td>

              {/* Status */}
              <td className="px-5 py-4">
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
                    STATUS_STYLES[job.status] ?? STATUS_STYLES.inactive
                  }`}
                >
                  {job.status}
                </span>
              </td>

              {/* Actions */}
              <td className="px-5 py-4">
                <div className="flex items-center gap-3">
                  {/* View */}
                  <button
                    onClick={() =>
                      router.push(`/dashboard/recruiter/jobs/${job._id}`)
                    }
                    className="text-muted transition-colors hover:text-white"
                    title="View"
                  >
                    <Eye className="h-4 w-4" />
                  </button>

                  {/* Edit */}
                  <button
                    onClick={() =>
                      router.push(`/dashboard/recruiter/jobs/${job._id}/edit`)
                    }
                    className="text-muted transition-colors hover:text-white"
                    title="Edit"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>

                  {/* Delete */}
                  <button
                    onClick={() => handleDelete(job._id)}
                    className="text-muted transition-colors hover:text-red-500"
                    title="Delete"
                  >
                    <TrashBin className="h-4 w-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}