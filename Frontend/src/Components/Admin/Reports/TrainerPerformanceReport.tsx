import {
    Bar,
    BarChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

import { Star } from "lucide-react";

import type { TrainerPerformance } from "./reportTypes";

interface TrainerPerformanceReportProps {
    data: TrainerPerformance[];
}

export default function TrainerPerformanceReport({
    data,
}: TrainerPerformanceReportProps) {
    return (
        <section className="rounded-xl border border-gray-200 bg-white p-5">
            <div className="mb-6">
                <h2 className="font-semibold text-gray-900">
                    Trainer Performance
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                    Training sessions completed by each trainer.
                </p>
            </div>

            <div className="h-70 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={data}
                        margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                    >
                        <CartesianGrid
                            strokeDasharray="3 3"
                            vertical={false}
                            stroke="#E5E7EB"
                        />

                        <XAxis
                            dataKey="name"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: "#6B7280", fontSize: 11 }}
                            interval={0}
                            angle={-15}
                            textAnchor="end"
                            height={65}
                        />

                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: "#6B7280", fontSize: 12 }}
                        />

                        <Tooltip
                            formatter={(value) => [
                                `${value} sessions`,
                                "Sessions",
                            ]}
                        />

                        <Bar
                            dataKey="sessions"
                            fill="#059669"
                            radius={[6, 6, 0, 0]}
                            maxBarSize={42}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            <div className="mt-5 divide-y divide-gray-100">
                {data.map((trainer, index) => (
                    <div
                        key={trainer.name}
                        className="flex items-center justify-between gap-3 py-3"
                    >
                        <div className="flex min-w-0 items-center gap-3">
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-xs font-semibold text-emerald-700">
                                {index + 1}
                            </div>

                            <div className="min-w-0">
                                <p className="truncate text-sm font-medium text-gray-900">
                                    {trainer.name}
                                </p>
                                <p className="text-xs text-gray-500">
                                    {trainer.members} assigned members
                                </p>
                            </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-3">
                            <span className="text-sm text-gray-600">
                                {trainer.sessions} sessions
                            </span>
                            <span className="inline-flex items-center gap-1 text-sm font-medium text-amber-600">
                                <Star size={13} fill="currentColor" />
                                {trainer.rating}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}