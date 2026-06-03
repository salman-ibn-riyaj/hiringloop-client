"use client";
import { Basic } from "@/components/dashboard/Basic";
import StatCard from "@/components/dashboard/StatCard";
import { authClient } from "@/lib/auth-client";
import { FileText, Persons, FileZipper, CircleCheck } from "@gravity-ui/icons";

const RecruiterDashboardHomePage = () => {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return (
      <div>
        <Basic />
      </div>
    );
  }
  const user = session?.user;
  console.log("Current User:", user);

  const stats = [
    { title: "Total Job Posts", value: "48", icon: FileText },
    { title: "Total Applicants", value: "1,284", icon: Persons },
    { title: "Active Jobs", value: "18", icon: FileZipper },
    { title: "Jobs Closed", value: "32", icon: CircleCheck },
  ];

  return (
    <div className="p-4 md:p-6 mt-4">
      <p className="text-xl md:text-2xl font-bold mb-6">Welcome {user.name}</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((item, index) => (
          <StatCard
            key={index}
            title={item.title}
            value={item.value}
            icon={item.icon}
          />
        ))}
      </div>
    </div>
  );
};

export default RecruiterDashboardHomePage;
