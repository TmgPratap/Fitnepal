import {
    Area,
    AreaChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

import type { MonthlyReport } from "./reportTypes";

interface AttendanceReportProps {
    data: MonthlyReport[];
}

export default function AttendanceReport({
    data,
}: AttendanceReportProps) {
    return (
        <section className="rounded-xl border border-gray-200 bg-white p-5">
            <div className="mb-6">
                <h2 className="font-semibold text-gray-900">
                    Attendance Trends
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                    Total gym visits recorded each month.
                </p>
            </div>

            <div className="h-70 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                        data={data}
                        margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                    >
                        <defs>
                            <linearGradient
                                id="attendanceGradient"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                            >
                                <stop
                                    offset="0%"
                                    stopColor="#3B82F6"
                                    stopOpacity={0.25}
                                />
                                <stop
                                    offset="95%"
                                    stopColor="#3B82F6"
                                    stopOpacity={0}
                                />
                            </linearGradient>
                        </defs>

                        <CartesianGrid
                            strokeDasharray="3 3"
                            vertical={false}
                            stroke="#E5E7EB"
                        />

                        <XAxis
                            dataKey="month"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: "#6B7280", fontSize: 12 }}
                        />

                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: "#6B7280", fontSize: 12 }}
                        />

                        <Tooltip
                            formatter={(value) => [
                                `${value} visits`,
                                "Attendance",
                            ]}
                        />

                        <Area
                            type="monotone"
                            dataKey="attendance"
                            stroke="#3B82F6"
                            strokeWidth={2.5}
                            fill="url(#attendanceGradient)"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </section>
    );
}