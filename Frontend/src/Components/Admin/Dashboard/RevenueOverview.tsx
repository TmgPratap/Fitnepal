
import { useState } from "react";
import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
} from "recharts";

import { revenueData } from "./dashboardData";

type Period = "monthly" | "yearly";

const formatNPR = (value: number) => {
    if (value >= 100000) {
        return `Rs. ${(value / 100000).toFixed(1)}L`;
    }

    return `Rs. ${(value / 1000).toFixed(0)}K`;
};

export default function RevenueOverview() {
    const [period, setPeriod] = useState<Period>("monthly");

    const data =
        period === "monthly" ? revenueData : revenueData;

    return (
        <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h2 className="text-lg font-semibold text-gray-900">
                        Revenue Overview
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Track your gym's revenue and expenses.
                    </p>
                </div>

                <select
                    value={period}
                    onChange={(e) => setPeriod(e.target.value as Period)}
                    className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-600 outline-none focus:border-emerald-500"
                >
                    <option value="monthly">Monthly</option>
                    <option value="yearly">Yearly</option>
                </select>
            </div>

            <div className="mb-5 flex flex-wrap gap-6">
                <div>
                    <p className="text-xs text-gray-500">Total Revenue</p>
                    <p className="mt-1 text-xl font-bold text-gray-900">
                        NPR 84,50,000
                    </p>
                </div>

                <div>
                    <p className="text-xs text-gray-500">Total Expenses</p>
                    <p className="mt-1 text-xl font-bold text-gray-900">
                        NPR 27,65,000
                    </p>
                </div>
            </div>

            <div className="h-75 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#059669" stopOpacity={0.2} />
                                <stop offset="95%" stopColor="#059669" stopOpacity={0} />
                            </linearGradient>

                            <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.2} />
                                <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                            </linearGradient>
                        </defs>

                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />

                        <XAxis
                            dataKey="month"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: "#9CA3AF", fontSize: 12 }}
                            dy={10}
                        />

                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: "#9CA3AF", fontSize: 12 }}
                            tickFormatter={formatNPR}
                            width={75}
                        />

                        <Tooltip
                            formatter={(value) => [
                                `NPR ${Number(value).toLocaleString("en-IN")}`,
                            ]}
                        />

                        <Legend verticalAlign="top" align="right" height={36} />

                        <Area
                            type="monotone"
                            dataKey="revenue"
                            name="Revenue"
                            stroke="#059669"
                            strokeWidth={2.5}
                            fill="url(#revenueGradient)"
                        />

                        <Area
                            type="monotone"
                            dataKey="expenses"
                            name="Expenses"
                            stroke="#F59E0B"
                            strokeWidth={2}
                            fill="url(#expenseGradient)"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </section>
    );
}
