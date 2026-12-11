
import { CalendarDays } from "lucide-react";

import DashboardStats from "./DashboardStats";
import RevenueOverview from "./RevenueOverview";
import MembershipOverview from "./MembershipOverview";
import RecentMembers from "./RecentMembers";
import RecentActivities from "./RecentActivities";

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Welcome back! Here's what's happening at your gym today.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-600">
          <CalendarDays size={17} />
          November 28, 2026
        </div>
      </div>

      {/* Statistics */}
      <DashboardStats />

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <RevenueOverview />
        </div>

        <MembershipOverview />
      </div>

      {/* Tables and activities */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <RecentMembers />
        </div>

        <RecentActivities />
      </div>
    </div>
  );
}
