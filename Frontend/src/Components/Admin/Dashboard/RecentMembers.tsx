
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import { recentMembers } from "./dashboardData";

const statusStyles = {
    Active: "bg-emerald-50 text-emerald-700",
    Pending: "bg-amber-50 text-amber-700",
    Expired: "bg-red-50 text-red-600",
};

export default function RecentMembers() {
    return (
        <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="flex items-center justify-between gap-3 border-b border-gray-100 p-5">
                <div>
                    <h2 className="text-lg font-semibold text-gray-900">
                        Recent Members
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Recently registered gym members.
                    </p>
                </div>

                <Link
                    to="/admin/members"
                    className="flex items-center gap-1 text-sm font-medium text-emerald-700 hover:text-emerald-800"
                >
                    View all <ArrowUpRight size={16} />
                </Link>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full min-w-162.5 text-left">
                    <thead className="bg-gray-50">
                        <tr className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                            <th className="px-5 py-3">Member</th>
                            <th className="px-5 py-3">Plan</th>
                            <th className="px-5 py-3">Joined Date</th>
                            <th className="px-5 py-3">Status</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-100">
                        {recentMembers.map((member) => (
                            <tr key={member.id} className="hover:bg-gray-50">
                                <td className="px-5 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-semibold text-emerald-700">
                                            {member.name
                                                .split(" ")
                                                .map((part) => part[0])
                                                .join("")}
                                        </div>

                                        <div>
                                            <p className="text-sm font-medium text-gray-900">
                                                {member.name}
                                            </p>
                                            <p className="text-xs text-gray-500">
                                                {member.email}
                                            </p>
                                        </div>
                                    </div>
                                </td>

                                <td className="px-5 py-4 text-sm text-gray-600">
                                    {member.plan}
                                </td>

                                <td className="px-5 py-4 text-sm text-gray-600">
                                    {member.joinedDate}
                                </td>

                                <td className="px-5 py-4">
                                    <span
                                        className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[member.status]}`}
                                    >
                                        {member.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}
