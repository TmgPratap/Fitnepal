
import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip,
} from "recharts";

import { membershipData } from "./dashboardData";

export default function MembershipOverview() {
    const total = membershipData.reduce(
        (sum, item) => sum + item.value,
        0
    );

    return (
        <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div>
                <h2 className="text-lg font-semibold text-gray-900">
                    Membership Overview
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                    Current membership distribution.
                </p>
            </div>

            <div className="relative mt-4 h-55">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={membershipData}
                            dataKey="value"
                            nameKey="name"
                            cx="50%"
                            cy="50%"
                            innerRadius={65}
                            outerRadius={90}
                            paddingAngle={4}
                            stroke="none"
                        >
                            {membershipData.map((item) => (
                                <Cell key={item.name} fill={item.color} />
                            ))}
                        </Pie>

                        <Tooltip />
                    </PieChart>
                </ResponsiveContainer>

                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold text-gray-900">
                        {total.toLocaleString("en-IN")}
                    </span>
                    <span className="text-xs text-gray-500">Total Members</span>
                </div>
            </div>

            <div className="mt-4 space-y-3">
                {membershipData.map((item) => (
                    <div
                        key={item.name}
                        className="flex items-center justify-between"
                    >
                        <div className="flex items-center gap-2">
                            <span
                                className="h-3 w-3 rounded-full"
                                style={{ backgroundColor: item.color }}
                            />
                            <span className="text-sm text-gray-600">{item.name}</span>
                        </div>

                        <span className="text-sm font-semibold text-gray-900">
                            {item.value.toLocaleString("en-IN")}
                        </span>
                    </div>
                ))}
            </div>
        </section>
    );
}
