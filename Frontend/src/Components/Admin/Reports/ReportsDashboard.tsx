import {
    Banknote,
    CalendarCheck,
    Dumbbell,
    Users,
} from "lucide-react";

import { useReports } from "./Provider/ReportsProvider";

import ReportsToolbar from "./ReportsToolbar";
import ReportStatCard from "./ReportStatCard";
import RevenueReport from "./RevenueReport";
import MembershipReport from "./MembershipReport";
import AttendanceReport from "./AttendanceReport";
import TrainerPerformanceReport from "./TrainerPerformanceReport";

import type { ReportDateRange } from "./reportTypes";

const currency = (value: number) =>
    `NPR ${value.toLocaleString("en-NP")}`;

export default function ReportsDashboard() {
    const {
        dateRange,
        setDateRange,
        monthlyData,
        membershipData,
        trainerData,
    } = useReports();

    const totalRevenue = monthlyData.reduce(
        (total, item) => total + item.revenue,
        0
    );

    const totalAttendance = monthlyData.reduce(
        (total, item) => total + item.attendance,
        0
    );

    const averageAttendance = Math.round(
        totalAttendance / Math.max(monthlyData.length, 1)
    );

    const latestMembers =
        monthlyData[monthlyData.length - 1]?.members ?? 0;

    const totalSessions = trainerData.reduce(
        (total, trainer) => total + trainer.sessions,
        0
    );

    const handleExport = () => {
        const rows: string[][] = [
            ["Report Type", "Name", "Value"],
            ...monthlyData.map((item) => [
                "Monthly Revenue",
                item.month,
                String(item.revenue),
            ]),
            ...monthlyData.map((item) => [
                "Monthly Memberships",
                item.month,
                String(item.members),
            ]),
            ...monthlyData.map((item) => [
                "Monthly Attendance",
                item.month,
                String(item.attendance),
            ]),
            ...membershipData.map((item) => [
                "Membership Distribution",
                item.plan,
                String(item.members),
            ]),
            ...trainerData.map((item) => [
                "Trainer Performance",
                item.name,
                String(item.sessions),
            ]),
        ];

        const csvContent = rows
            .map((row) =>
                row
                    .map((value) => `"${value.replace(/"/g, '""')}"`)
                    .join(",")
            )
            .join("\n");

        const blob = new Blob(
            ["\uFEFF" + csvContent],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = `fittrack-report-${dateRange}.csv`;

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        URL.revokeObjectURL(url);
    };

    const handleDateRangeChange = (range: ReportDateRange) => {
        setDateRange(range);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                <div>
                    <h1 className="text-2xl font-semibold text-gray-900">
                        Reports & Analytics
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Monitor gym performance and understand your business growth.
                    </p>
                </div>

                <ReportsToolbar
                    dateRange={dateRange}
                    onDateRangeChange={handleDateRangeChange}
                    onExport={handleExport}
                />
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <ReportStatCard
                    title="Total Revenue"
                    value={currency(totalRevenue)}
                    change="+12.5%"
                    positive
                    icon={Banknote}
                    iconColor="bg-emerald-50 text-emerald-600"
                />

                <ReportStatCard
                    title="Total Members"
                    value={String(latestMembers)}
                    change="+8.2%"
                    positive
                    icon={Users}
                    iconColor="bg-blue-50 text-blue-600"
                />

                <ReportStatCard
                    title="Average Attendance"
                    value={averageAttendance.toLocaleString("en-NP")}
                    change="+6.4%"
                    positive
                    icon={CalendarCheck}
                    iconColor="bg-purple-50 text-purple-600"
                />

                <ReportStatCard
                    title="Trainer Sessions"
                    value={totalSessions.toLocaleString("en-NP")}
                    change="+4.8%"
                    positive
                    icon={Dumbbell}
                    iconColor="bg-amber-50 text-amber-600"
                />
            </div>

            {/* Revenue */}
            <RevenueReport data={monthlyData} />

            {/* Membership and Attendance */}
            <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
                <MembershipReport data={membershipData} />
                <AttendanceReport data={monthlyData} />
            </div>

            {/* Trainer Performance */}
            <TrainerPerformanceReport data={trainerData} />

            <p className="text-xs text-gray-400">
                Report figures are demonstration data and are not yet connected
                to live member, payment, attendance, or trainer records.
            </p>
        </div>
    );
}