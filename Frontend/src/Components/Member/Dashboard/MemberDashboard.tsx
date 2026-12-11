
import {
    ArrowRight,
    CalendarCheck,
    CalendarDays,
    CheckCircle2,
    Clock,
    CreditCard,
    Dumbbell,
    UserRound,
    Wallet,
} from "lucide-react";

import { useMemo } from "react";
import type { ElementType } from "react";
import { useNavigate } from "react-router-dom";

import { useMemberAuth } from "../Auth/Provider/MemberAuthProvider";

import { useMemberAttendance } from "../Attendance/Provider/MemberAttendanceProvider";
import { usePayments } from "../../Admin/Payments/Provider/PaymentsProvider";
import { useWorkoutPlans } from "../../Admin/WorkoutPlans/Provider/WorkoutPlansProvider";
import { useWorkoutSessions } from "../../Admin/WorkoutSessions/Provider/WorkoutSessionsProvider";

const currencyFormatter = new Intl.NumberFormat("en-NP", {
    style: "currency",
    currency: "NPR",
    maximumFractionDigits: 0,
});

const dateFormatter = new Intl.DateTimeFormat("en-NP", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kathmandu",
});

function formatDate(value: string) {
    if (!value) return "—";

    // Date-only values should not shift to the previous day.
    const date = /^\d{4}-\d{2}-\d{2}$/.test(value)
        ? new Date(`${value}T00:00:00`)
        : new Date(value);

    if (Number.isNaN(date.getTime())) return value;

    return dateFormatter.format(date);
}

function formatTime(value: string | null) {
    if (!value) return "—";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "—";

    return new Intl.DateTimeFormat("en-NP", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
        timeZone: "Asia/Kathmandu",
    }).format(date);
}

function getDateValue(value: string) {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? 0 : date.getTime();
}

function getKathmanduToday() {
    const dateString = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Kathmandu",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    }).format(new Date());

    return new Date(`${dateString}T00:00:00`);
}

function StatusBadge({ status }: { status: string }) {
    const styles: Record<string, string> = {
        Present: "bg-emerald-50 text-emerald-700",
        Late: "bg-amber-50 text-amber-700",
        Absent: "bg-red-50 text-red-700",
        Paid: "bg-emerald-50 text-emerald-700",
        Pending: "bg-amber-50 text-amber-700",
        Failed: "bg-red-50 text-red-700",
        Refunded: "bg-gray-100 text-gray-600",
        Active: "bg-emerald-50 text-emerald-700",
        Inactive: "bg-gray-100 text-gray-600",
        Scheduled: "bg-blue-50 text-blue-700",
        "In Progress": "bg-amber-50 text-amber-700",
        Completed: "bg-emerald-50 text-emerald-700",
        Cancelled: "bg-red-50 text-red-700",
    };

    return (
        <span
            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${styles[status] ?? "bg-gray-100 text-gray-600"
                }`}
        >
            {status}
        </span>
    );
}

interface StatCardProps {
    title: string;
    value: string | number;
    description: string;
    icon: ElementType;
    iconStyle: string;
}

function StatCard({
    title,
    value,
    description,
    icon: Icon,
    iconStyle,
}: StatCardProps) {
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-500">
                    {title}
                </p>

                <div
                    className={`flex h-10 w-10 items-center justify-center rounded-lg ${iconStyle}`}
                >
                    <Icon size={20} />
                </div>
            </div>

            <h3 className="mt-4 text-2xl font-bold text-gray-900">
                {value}
            </h3>

            <p className="mt-1 text-xs text-gray-500">
                {description}
            </p>
        </div>
    );
}

export default function MemberDashboard() {
    const { currentMember } = useMemberAuth();

    const { attendance } = useMemberAttendance();
    const { payments } = usePayments();
    const { plans } = useWorkoutPlans();
    const { sessions } = useWorkoutSessions();

    const navigate = useNavigate();

    const dashboardData = useMemo(() => {
        if (!currentMember) return null;

        // Attendance API already returns only the logged-in member's records.
        const memberAttendance = [...attendance].sort(
            (a, b) =>
                new Date(b.attendance_date).getTime() -
                new Date(a.attendance_date).getTime()
        );

        const memberPayments = payments
            .filter((payment) => payment.memberId === currentMember.id)
            .sort(
                (a, b) =>
                    getDateValue(b.paymentDate) -
                    getDateValue(a.paymentDate)
            );

        // Use Nepal's local date for monthly attendance calculations.
        const today = getKathmanduToday();

        const currentMonth = today.getMonth();
        const currentYear = today.getFullYear();

        const thisMonthAttendance = memberAttendance.filter((record) => {
            const date = new Date(
                `${record.attendance_date}T00:00:00`
            );

            return (
                !Number.isNaN(date.getTime()) &&
                date.getMonth() === currentMonth &&
                date.getFullYear() === currentYear
            );
        });

        const paidPayments = memberPayments.filter(
            (payment) => payment.status === "Paid"
        );

        const pendingPayments = memberPayments.filter(
            (payment) => payment.status === "Pending"
        );

        const totalPaid = paidPayments.reduce(
            (total, payment) => total + payment.amount,
            0
        );

        const totalPending = pendingPayments.reduce(
            (total, payment) => total + payment.amount,
            0
        );

        const activePlans = plans.filter(
            (plan) => plan.status === "Active"
        );

        const upcomingSessions = sessions
            .filter((session) => {
                const sessionDate = new Date(session.date);
                sessionDate.setHours(0, 0, 0, 0);

                return (
                    sessionDate >= today &&
                    session.status === "Scheduled"
                );
            })
            .sort(
                (a, b) =>
                    getDateValue(a.date) - getDateValue(b.date)
            )
            .slice(0, 3);

        const presentCount = thisMonthAttendance.filter(
            (record) => record.status === "Present"
        ).length;

        const lateCount = thisMonthAttendance.filter(
            (record) => record.status === "Late"
        ).length;

        const absentCount = thisMonthAttendance.filter(
            (record) => record.status === "Absent"
        ).length;

        return {
            memberAttendance,
            memberPayments,
            thisMonthAttendance,
            totalPaid,
            totalPending,
            activePlans,
            upcomingSessions,
            presentCount,
            lateCount,
            absentCount,
        };
    }, [currentMember, attendance, payments, plans, sessions]);

    if (!currentMember || !dashboardData) return null;

    const {
        memberAttendance,
        memberPayments,
        thisMonthAttendance,
        totalPaid,
        totalPending,
        activePlans,
        upcomingSessions,
        presentCount,
        lateCount,
        absentCount,
    } = dashboardData;

    const stats = [
        {
            title: "Membership Plan",
            value: currentMember.plan,
            description: "Your current membership",
            icon: CreditCard,
            iconStyle: "bg-blue-50 text-blue-600",
        },
        {
            title: "Visits This Month",
            value: thisMonthAttendance.length,
            description: `${presentCount} present · ${lateCount} late · ${absentCount} absent`,
            icon: CalendarCheck,
            iconStyle: "bg-emerald-50 text-emerald-600",
        },
        {
            title: "Total Payments",
            value: currencyFormatter.format(totalPaid),
            description: `${memberPayments.length} payment records`,
            icon: Wallet,
            iconStyle: "bg-purple-50 text-purple-600",
        },
        {
            title: "Active Workout Plans",
            value: activePlans.length,
            description: "Available gym workout plans",
            icon: Dumbbell,
            iconStyle: "bg-orange-50 text-orange-600",
        },
    ];

    return (
        <div className="space-y-6">
            {/* Welcome Banner */}
            <section className="relative overflow-hidden rounded-2xl bg-linear-to-r from-emerald-800 via-emerald-700 to-emerald-500 p-6 text-white shadow-sm sm:p-8">
                <div className="relative z-10 max-w-2xl">
                    <p className="text-sm font-medium text-emerald-100">
                        MEMBER DASHBOARD
                    </p>

                    <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
                        Welcome back, {currentMember.name.split(" ")[0]}!
                    </h1>

                    <p className="mt-2 max-w-xl text-sm leading-6 text-emerald-50">
                        Stay consistent, track your progress, and keep
                        moving towards your fitness goals.
                    </p>

                    <div className="mt-5 flex flex-wrap gap-3">
                        <button
                            type="button"
                            onClick={() =>
                                navigate("/member/workout-plans")
                            }
                            className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50"
                        >
                            Explore Workout Plans
                            <ArrowRight size={17} />
                        </button>

                        <button
                            type="button"
                            onClick={() => navigate("/member/profile")}
                            className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                        >
                            My Profile
                            <UserRound size={17} />
                        </button>
                    </div>
                </div>

                <div className="pointer-events-none absolute -right-12 -top-20 h-72 w-72 rounded-full border-35 border-white/10" />
                <div className="pointer-events-none absolute -bottom-32 right-24 h-64 w-64 rounded-full border-30 border-white/10" />
            </section>

            {/* Overview */}
            <section>
                <div className="mb-4">
                    <h2 className="text-lg font-semibold text-gray-900">
                        Your Overview
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        A quick look at your gym activity.
                    </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {stats.map((stat) => (
                        <StatCard key={stat.title} {...stat} />
                    ))}
                </div>
            </section>

            {/* Membership and Attendance */}
            <section className="grid gap-5 xl:grid-cols-2">
                {/* Membership Card */}
                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="font-semibold text-gray-900">
                                Membership Overview
                            </h2>
                            <p className="mt-1 text-xs text-gray-500">
                                Your membership details
                            </p>
                        </div>

                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                            <CreditCard size={20} />
                        </div>
                    </div>

                    <div className="mt-5 rounded-xl bg-linear-to-br from-emerald-700 to-emerald-500 p-5 text-white">
                        <div className="flex items-start justify-between gap-3">
                            <div>
                                <p className="text-sm text-emerald-100">
                                    Current Plan
                                </p>
                                <h3 className="mt-1 text-2xl font-bold">
                                    {currentMember.plan}
                                </h3>
                            </div>

                            <StatusBadge status={currentMember.status} />
                        </div>

                        <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/20 pt-4">
                            <div>
                                <p className="text-xs text-emerald-100">
                                    Membership Started
                                </p>
                                <p className="mt-1 text-sm font-semibold">
                                    {formatDate(currentMember.joinDate)}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-emerald-100">
                                    Membership Expires
                                </p>
                                <p className="mt-1 text-sm font-semibold">
                                    {formatDate(currentMember.expiryDate)}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Attendance Summary */}
                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="font-semibold text-gray-900">
                                Attendance Summary
                            </h2>
                            <p className="mt-1 text-xs text-gray-500">
                                Your attendance this month
                            </p>
                        </div>

                        <CalendarCheck
                            size={21}
                            className="text-emerald-600"
                        />
                    </div>

                    <div className="mt-5 grid grid-cols-3 gap-3">
                        <div className="rounded-xl bg-emerald-50 p-4">
                            <p className="text-xs text-emerald-700">
                                Present
                            </p>
                            <p className="mt-2 text-2xl font-bold text-emerald-700">
                                {presentCount}
                            </p>
                        </div>

                        <div className="rounded-xl bg-amber-50 p-4">
                            <p className="text-xs text-amber-700">
                                Late
                            </p>
                            <p className="mt-2 text-2xl font-bold text-amber-700">
                                {lateCount}
                            </p>
                        </div>

                        <div className="rounded-xl bg-red-50 p-4">
                            <p className="text-xs text-red-700">
                                Absent
                            </p>
                            <p className="mt-2 text-2xl font-bold text-red-700">
                                {absentCount}
                            </p>
                        </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                        <div>
                            <p className="text-xs text-gray-500">
                                Total records this month
                            </p>
                            <p className="mt-1 text-lg font-bold text-gray-900">
                                {thisMonthAttendance.length}
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={() => navigate("/member/attendance")}
                            className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-600 transition hover:text-emerald-700"
                        >
                            View History
                            <ArrowRight size={16} />
                        </button>
                    </div>
                </div>
            </section>

            {/* Payments */}
            <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="font-semibold text-gray-900">
                            Payment Overview
                        </h2>
                        <p className="mt-1 text-xs text-gray-500">
                            Your payment records
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => navigate("/member/payments")}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-600 transition hover:text-emerald-700"
                    >
                        View All
                        <ArrowRight size={16} />
                    </button>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl bg-emerald-50 p-4">
                        <div className="flex items-center gap-2 text-emerald-700">
                            <CheckCircle2 size={18} />
                            <p className="text-sm font-medium">
                                Total Paid
                            </p>
                        </div>

                        <p className="mt-2 text-2xl font-bold text-emerald-800">
                            {currencyFormatter.format(totalPaid)}
                        </p>
                    </div>

                    <div className="rounded-xl bg-amber-50 p-4">
                        <div className="flex items-center gap-2 text-amber-700">
                            <Clock size={18} />
                            <p className="text-sm font-medium">
                                Pending Payments
                            </p>
                        </div>

                        <p className="mt-2 text-2xl font-bold text-amber-800">
                            {currencyFormatter.format(totalPending)}
                        </p>
                    </div>
                </div>

                <div className="mt-5 overflow-x-auto">
                    <table className="w-full min-w-150 text-left text-sm">
                        <thead>
                            <tr className="border-b border-gray-100 text-xs text-gray-500">
                                <th className="px-3 py-3 font-medium">
                                    Transaction ID
                                </th>
                                <th className="px-3 py-3 font-medium">
                                    Date
                                </th>
                                <th className="px-3 py-3 font-medium">
                                    Amount
                                </th>
                                <th className="px-3 py-3 font-medium">
                                    Status
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {memberPayments.slice(0, 4).map((payment) => (
                                <tr
                                    key={payment.id}
                                    className="border-b border-gray-50 last:border-0"
                                >
                                    <td className="px-3 py-3 font-medium text-gray-800">
                                        {payment.transactionId}
                                    </td>
                                    <td className="px-3 py-3 text-gray-600">
                                        {formatDate(payment.paymentDate)}
                                    </td>
                                    <td className="px-3 py-3 font-medium text-gray-800">
                                        {currencyFormatter.format(payment.amount)}
                                    </td>
                                    <td className="px-3 py-3">
                                        <StatusBadge status={payment.status} />
                                    </td>
                                </tr>
                            ))}

                            {memberPayments.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={4}
                                        className="px-3 py-8 text-center text-sm text-gray-500"
                                    >
                                        No payment records found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* Workout Plans and Sessions */}
            <section className="grid gap-5 xl:grid-cols-2">
                {/* Active Workout Plans */}
                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="font-semibold text-gray-900">
                                Workout Plans
                            </h2>
                            <p className="mt-1 text-xs text-gray-500">
                                Active plans available at the gym
                            </p>
                        </div>

                        <Dumbbell
                            size={21}
                            className="text-emerald-600"
                        />
                    </div>

                    <div className="mt-4 space-y-3">
                        {activePlans.slice(0, 3).map((plan) => (
                            <div
                                key={plan.id}
                                className="rounded-lg border border-gray-100 p-4 transition hover:border-emerald-200"
                            >
                                <div className="flex flex-wrap items-start justify-between gap-2">
                                    <div>
                                        <h3 className="font-semibold text-gray-800">
                                            {plan.name}
                                        </h3>
                                        <p className="mt-1 text-xs text-gray-500">
                                            {plan.goal} · {plan.difficulty}
                                        </p>
                                    </div>

                                    <StatusBadge status={plan.status} />
                                </div>

                                <div className="mt-3 flex flex-wrap gap-4 text-xs text-gray-500">
                                    <span>
                                        {plan.durationWeeks} weeks
                                    </span>
                                    <span>
                                        {plan.daysPerWeek} days/week
                                    </span>
                                    <span>
                                        {plan.exercises.length} exercises
                                    </span>
                                </div>
                            </div>
                        ))}

                        {activePlans.length === 0 && (
                            <p className="rounded-lg bg-gray-50 px-4 py-8 text-center text-sm text-gray-500">
                                No active workout plans available.
                            </p>
                        )}
                    </div>

                    <button
                        type="button"
                        onClick={() => navigate("/member/workout-plans")}
                        className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-emerald-600 hover:text-emerald-700"
                    >
                        Explore Plans
                        <ArrowRight size={16} />
                    </button>
                </div>

                {/* Upcoming Sessions */}
                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="font-semibold text-gray-900">
                                Upcoming Gym Sessions
                            </h2>
                            <p className="mt-1 text-xs text-gray-500">
                                Scheduled sessions at your gym
                            </p>
                        </div>

                        <CalendarDays
                            size={21}
                            className="text-emerald-600"
                        />
                    </div>

                    <div className="mt-4 space-y-3">
                        {upcomingSessions.map((session) => (
                            <div
                                key={session.id}
                                className="rounded-lg border border-gray-100 p-4"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <div>
                                        <h3 className="font-semibold text-gray-800">
                                            {session.title}
                                        </h3>
                                        <p className="mt-1 text-xs text-gray-500">
                                            Trainer: {session.trainerName}
                                        </p>
                                    </div>

                                    <StatusBadge status={session.status} />
                                </div>

                                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-gray-500">
                                    <span className="inline-flex items-center gap-1">
                                        <CalendarDays size={14} />
                                        {formatDate(session.date)}
                                    </span>

                                    <span className="inline-flex items-center gap-1">
                                        <Clock size={14} />
                                        {session.startTime}
                                    </span>
                                </div>

                                <p className="mt-2 text-xs text-gray-500">
                                    {session.location}
                                </p>
                            </div>
                        ))}

                        {upcomingSessions.length === 0 && (
                            <p className="rounded-lg bg-gray-50 px-4 py-8 text-center text-sm text-gray-500">
                                No upcoming gym sessions scheduled.
                            </p>
                        )}
                    </div>
                </div>
            </section>

            {/* Recent Attendance */}
            <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="font-semibold text-gray-900">
                            Recent Attendance
                        </h2>
                        <p className="mt-1 text-xs text-gray-500">
                            Your latest gym visits
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => navigate("/member/attendance")}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-600 hover:text-emerald-700"
                    >
                        View All
                        <ArrowRight size={16} />
                    </button>
                </div>

                <div className="mt-4 overflow-x-auto">
                    <table className="w-full min-w-137.5 text-left text-sm">
                        <thead>
                            <tr className="border-b border-gray-100 text-xs text-gray-500">
                                <th className="px-3 py-3 font-medium">
                                    Date
                                </th>
                                <th className="px-3 py-3 font-medium">
                                    Check In
                                </th>
                                <th className="px-3 py-3 font-medium">
                                    Check Out
                                </th>
                                <th className="px-3 py-3 font-medium">
                                    Status
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {memberAttendance.slice(0, 5).map((record) => (
                                <tr
                                    key={record.id}
                                    className="border-b border-gray-50 last:border-0"
                                >
                                    <td className="px-3 py-3 font-medium text-gray-800">
                                        {formatDate(record.attendance_date)}
                                    </td>
                                    <td className="px-3 py-3 text-gray-600">
                                        {formatTime(record.check_in_time)}
                                    </td>
                                    <td className="px-3 py-3 text-gray-600">
                                        {formatTime(record.check_out_time)}
                                    </td>
                                    <td className="px-3 py-3">
                                        <StatusBadge status={record.status} />
                                    </td>
                                </tr>
                            ))}

                            {memberAttendance.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={4}
                                        className="px-3 py-8 text-center text-sm text-gray-500"
                                    >
                                        No attendance records found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* Account Information */}
            <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                        <UserRound size={20} />
                    </div>

                    <div>
                        <h2 className="font-semibold text-gray-900">
                            Account Information
                        </h2>
                        <p className="mt-1 text-xs text-gray-500">
                            Your registered member details
                        </p>
                    </div>
                </div>

                <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    <div>
                        <p className="text-xs text-gray-500">
                            Member ID
                        </p>
                        <p className="mt-1 text-sm font-medium text-gray-800">
                            {currentMember.id}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-gray-500">
                            Full Name
                        </p>
                        <p className="mt-1 text-sm font-medium text-gray-800">
                            {currentMember.name}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-gray-500">
                            Email Address
                        </p>
                        <p className="mt-1 break-all text-sm font-medium text-gray-800">
                            {currentMember.email}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-gray-500">
                            Phone Number
                        </p>
                        <p className="mt-1 text-sm font-medium text-gray-800">
                            {currentMember.phone}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-gray-500">
                            Membership Status
                        </p>
                        <div className="mt-1">
                            <StatusBadge status={currentMember.status} />
                        </div>
                    </div>

                    <div>
                        <p className="text-xs text-gray-500">
                            Expiry Date
                        </p>
                        <p className="mt-1 text-sm font-medium text-gray-800">
                            {formatDate(currentMember.expiryDate)}
                        </p>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={() => navigate("/member/profile")}
                    className="mt-5 inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:border-emerald-300 hover:text-emerald-700"
                >
                    Manage Profile
                    <ArrowRight size={16} />
                </button>
            </section>
        </div>
    );
}
