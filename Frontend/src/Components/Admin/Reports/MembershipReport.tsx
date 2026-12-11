import {
    Cell,
    Pie,
    PieChart,
    ResponsiveContainer,
    Tooltip,
} from "recharts";

import type { MembershipDistribution } from "./reportTypes";

interface MembershipReportProps {
    data: MembershipDistribution[];
}

const COLORS = ["#10B981", "#3B82F6", "#8B5CF6"];

export default function MembershipReport({
    data,
}: MembershipReportProps) {
    const totalMembers = data.reduce(
        (total, item) => total + item.members,
        0
    );

    return (
        <section className="rounded-xl border border-gray-200 bg-white p-5">
            <div>
                <h2 className="font-semibold text-gray-900">
                    Membership Distribution
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                    Members grouped by membership plan.
                </p>
            </div>

            <div className="relative mt-4 h-55">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            dataKey="members"
                            nameKey="plan"
                            cx="50%"
                            cy="50%"
                            innerRadius={65}
                            outerRadius={90}
                            paddingAngle={4}
                        >
                            {data.map((entry, index) => (
                                <Cell
                                    key={entry.plan}
                                    fill={COLORS[index % COLORS.length]}
                                />
                            ))}
                        </Pie>

                        <Tooltip
                            formatter={(value) => [
                                `${value} members`,
                                "Members",
                            ]}
                        />
                    </PieChart>
                </ResponsiveContainer>

                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-semibold text-gray-900">
                        {totalMembers}
                    </span>
                    <span className="text-xs text-gray-500">
                        Total Members
                    </span>
                </div>
            </div>

            <div className="mt-3 space-y-3">
                {data.map((item, index) => (
                    <div
                        key={item.plan}
                        className="flex items-center justify-between"
                    >
                        <div className="flex items-center gap-2">
                            <span
                                className="h-2.5 w-2.5 rounded-full"
                                style={{
                                    backgroundColor:
                                        COLORS[index % COLORS.length],
                                }}
                            />
                            <span className="text-sm text-gray-600">
                                {item.plan}
                            </span>
                        </div>

                        <span className="text-sm font-semibold text-gray-900">
                            {item.members}
                        </span>
                    </div>
                ))}
            </div>
        </section>
    );
}