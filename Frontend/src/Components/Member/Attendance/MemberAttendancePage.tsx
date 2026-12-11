
import { useState } from "react";

import {
    CalendarCheck,
    CheckCircle2,
    Clock3,
    LogIn,
    LogOut,
    RefreshCw,
    X,
    AlertTriangle,
} from "lucide-react";

import { useMemberAttendance } from "./Provider/MemberAttendanceProvider";

function formatDate(value: string) {
    if (!value) return "—";

    const date = new Date(`${value}T00:00:00`);

    return new Intl.DateTimeFormat("en-NP", {
        day: "numeric",
        month: "long",
        year: "numeric",
    }).format(date);
}

function formatTime(value: string | null) {
    if (!value) return "—";

    return new Intl.DateTimeFormat("en-NP", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
        timeZone: "Asia/Kathmandu",
    }).format(new Date(value));
}

function formatDuration(
    checkIn: string | null,
    checkOut: string | null
) {
    if (!checkIn) return "—";

    const start = new Date(checkIn).getTime();
    const end = checkOut
        ? new Date(checkOut).getTime()
        : Date.now();

    const minutes = Math.max(0, Math.floor((end - start) / 60000));
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    if (hours === 0) return `${remainingMinutes} min`;

    return `${hours} hr ${remainingMinutes} min`;
}

export default function MemberAttendancePage() {
    const [showCheckoutModal, setShowCheckoutModal] = useState(false);

    const {
        attendance,
        todayAttendance,
        isCheckedIn,
        hasCheckedOut,
        isLoading,
        isSubmitting,
        error,
        checkIn,
        checkOut,
        refreshAttendance,
    } = useMemberAttendance();

    const handleCheckIn = async () => {
        try {
            await checkIn();
        } catch {
            // The provider exposes the API error for display.
        }
    };

    const handleConfirmCheckout = async () => {
        try {
            await checkOut();
            setShowCheckoutModal(false);
        } catch {
            // Keep the modal open so the member can retry.
        }
    };

    const handleAttendanceAction = () => {
        if (isCheckedIn) {
            setShowCheckoutModal(true);
        } else {
            void handleCheckIn();
        }
    };

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        My Attendance
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Check in, check out, and review your gym visits.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => void refreshAttendance()}
                    disabled={isLoading}
                    className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    <RefreshCw
                        size={16}
                        className={isLoading ? "animate-spin" : ""}
                    />
                    Refresh
                </button>
            </div>

            {/* Today's Attendance */}
            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                        <CalendarCheck size={22} />
                    </div>

                    <div>
                        <h2 className="font-semibold text-gray-900">
                            Today's Attendance
                        </h2>
                        <p className="text-sm text-gray-500">
                            {new Intl.DateTimeFormat("en-NP", {
                                dateStyle: "full",
                                timeZone: "Asia/Kathmandu",
                            }).format(new Date())}
                        </p>
                    </div>
                </div>

                {isLoading ? (
                    <div className="mt-6 animate-pulse space-y-3">
                        <div className="h-5 w-40 rounded bg-gray-100" />
                        <div className="h-12 w-full rounded-lg bg-gray-100" />
                    </div>
                ) : (
                    <>
                        <div className="mt-6 rounded-xl border border-gray-100 bg-gray-50 p-4 sm:p-5">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div>
                                    <p className="text-sm text-gray-500">
                                        Current Status
                                    </p>

                                    <div className="mt-2 flex items-center gap-2">
                                        <span
                                            className={`h-2.5 w-2.5 rounded-full ${isCheckedIn
                                                    ? "bg-emerald-500"
                                                    : hasCheckedOut
                                                        ? "bg-blue-500"
                                                        : "bg-gray-400"
                                                }`}
                                        />

                                        <h3 className="text-lg font-bold text-gray-900">
                                            {isCheckedIn
                                                ? "Currently Checked In"
                                                : hasCheckedOut
                                                    ? "Today's Visit Completed"
                                                    : "Not Checked In"}
                                        </h3>
                                    </div>

                                    <p className="mt-1 text-sm text-gray-500">
                                        {isCheckedIn
                                            ? "Your gym session is active."
                                            : hasCheckedOut
                                                ? "You have completed today's gym visit."
                                                : "Check in when you arrive at the gym."}
                                    </p>
                                </div>

                                <span
                                    className={`rounded-full px-3 py-1 text-xs font-semibold ${isCheckedIn
                                            ? "bg-emerald-100 text-emerald-700"
                                            : hasCheckedOut
                                                ? "bg-blue-100 text-blue-700"
                                                : "bg-gray-200 text-gray-600"
                                        }`}
                                >
                                    {isCheckedIn
                                        ? "Present"
                                        : hasCheckedOut
                                            ? "Completed"
                                            : "Not Present"}
                                </span>
                            </div>

                            <div className="mt-5 grid gap-3 sm:grid-cols-3">
                                <div className="rounded-lg border border-gray-100 bg-white p-3">
                                    <p className="text-xs text-gray-500">
                                        Check In
                                    </p>
                                    <p className="mt-1 font-semibold text-gray-900">
                                        {formatTime(
                                            todayAttendance?.check_in_time ?? null
                                        )}
                                    </p>
                                </div>

                                <div className="rounded-lg border border-gray-100 bg-white p-3">
                                    <p className="text-xs text-gray-500">
                                        Check Out
                                    </p>
                                    <p className="mt-1 font-semibold text-gray-900">
                                        {formatTime(
                                            todayAttendance?.check_out_time ?? null
                                        )}
                                    </p>
                                </div>

                                <div className="rounded-lg border border-gray-100 bg-white p-3">
                                    <p className="text-xs text-gray-500">
                                        Visit Duration
                                    </p>
                                    <p className="mt-1 font-semibold text-gray-900">
                                        {formatDuration(
                                            todayAttendance?.check_in_time ?? null,
                                            todayAttendance?.check_out_time ?? null
                                        )}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {!hasCheckedOut && (
                            <button
                                type="button"
                                onClick={handleAttendanceAction}
                                disabled={isSubmitting}
                                className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold text-white shadow-sm transition disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto ${isCheckedIn
                                        ? "bg-red-600 hover:bg-red-700"
                                        : "bg-emerald-600 hover:bg-emerald-700"
                                    }`}
                            >
                                {isSubmitting ? (
                                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                                ) : isCheckedIn ? (
                                    <LogOut size={17} />
                                ) : (
                                    <LogIn size={17} />
                                )}

                                {isSubmitting
                                    ? "Please wait..."
                                    : isCheckedIn
                                        ? "Check Out"
                                        : "Check In"}
                            </button>
                        )}

                        {hasCheckedOut && (
                            <div className="mt-5 flex items-center gap-2 text-sm font-medium text-emerald-700">
                                <CheckCircle2 size={18} />
                                Your attendance for today is complete.
                            </div>
                        )}
                    </>
                )}

                {error && (
                    <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
                        {error}
                    </p>
                )}
            </section>

            {/* Attendance History */}
            <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                <div className="border-b border-gray-100 p-5">
                    <h2 className="font-semibold text-gray-900">
                        Attendance History
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Your recorded gym visits.
                    </p>
                </div>

                {isLoading ? (
                    <div className="space-y-3 p-5">
                        {[1, 2, 3].map((item) => (
                            <div
                                key={item}
                                className="h-12 animate-pulse rounded-lg bg-gray-100"
                            />
                        ))}
                    </div>
                ) : attendance.length === 0 ? (
                    <div className="px-5 py-12 text-center">
                        <Clock3
                            size={30}
                            className="mx-auto text-gray-300"
                        />
                        <p className="mt-3 font-medium text-gray-700">
                            No attendance records yet
                        </p>
                        <p className="mt-1 text-sm text-gray-500">
                            Your gym visits will appear here after you check in.
                        </p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-162.5 text-left text-sm">
                            <thead>
                                <tr className="border-b border-gray-100 bg-gray-50 text-xs text-gray-500">
                                    <th className="px-5 py-3 font-medium">
                                        Date
                                    </th>
                                    <th className="px-5 py-3 font-medium">
                                        Check In
                                    </th>
                                    <th className="px-5 py-3 font-medium">
                                        Check Out
                                    </th>
                                    <th className="px-5 py-3 font-medium">
                                        Duration
                                    </th>
                                    <th className="px-5 py-3 font-medium">
                                        Status
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {attendance.map((record) => (
                                    <tr
                                        key={record.id}
                                        className="border-b border-gray-50 last:border-0"
                                    >
                                        <td className="px-5 py-4 font-medium text-gray-800">
                                            {formatDate(record.attendance_date)}
                                        </td>
                                        <td className="px-5 py-4 text-gray-600">
                                            {formatTime(record.check_in_time)}
                                        </td>
                                        <td className="px-5 py-4 text-gray-600">
                                            {formatTime(record.check_out_time)}
                                        </td>
                                        <td className="px-5 py-4 text-gray-600">
                                            {formatDuration(
                                                record.check_in_time,
                                                record.check_out_time
                                            )}
                                        </td>
                                        <td className="px-5 py-4">
                                            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                                                {record.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>

            {/* Checkout Confirmation Modal */}
            {showCheckoutModal && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
                    onClick={() => {
                        if (!isSubmitting) {
                            setShowCheckoutModal(false);
                        }
                    }}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="checkout-modal-title"
                        className="w-full max-w-md animate-in fade-in zoom-in-95 rounded-2xl bg-white p-6 shadow-2xl duration-200"
                        onClick={(event) => event.stopPropagation()}
                    >
                        {/* Modal Header */}
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
                                    <LogOut size={21} />
                                </div>

                                <h2
                                    id="checkout-modal-title"
                                    className="text-lg font-bold text-gray-900"
                                >
                                    Confirm Check Out
                                </h2>
                            </div>

                            <button
                                type="button"
                                onClick={() => setShowCheckoutModal(false)}
                                disabled={isSubmitting}
                                className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 disabled:cursor-not-allowed disabled:opacity-50"
                                aria-label="Close checkout confirmation"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Modal Content */}
                        <div className="mt-6 text-center">
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-50">
                                <AlertTriangle
                                    size={30}
                                    className="text-amber-600"
                                />
                            </div>

                            <h3 className="mt-4 text-lg font-semibold text-gray-900">
                                Are you sure you want to check out?
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-gray-500">
                                Once you check out, your gym session will
                                end for today. Your Workout Plans and
                                Workout Sessions will be locked until
                                your next check-in.
                            </p>
                        </div>

                        {/* Session Information */}
                        <div className="mt-5 rounded-xl border border-amber-100 bg-amber-50 p-4">
                            <div className="flex items-start gap-3">
                                <Clock3
                                    size={18}
                                    className="mt-0.5 shrink-0 text-amber-600"
                                />

                                <div>
                                    <p className="text-sm font-semibold text-amber-900">
                                        Today's session will be completed
                                    </p>
                                    <p className="mt-1 text-xs leading-5 text-amber-800">
                                        You can access your next workout
                                        after checking in on your next
                                        gym visit.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Modal Actions */}
                        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row">
                            <button
                                type="button"
                                onClick={() => setShowCheckoutModal(false)}
                                disabled={isSubmitting}
                                className="flex-1 rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                onClick={() => void handleConfirmCheckout()}
                                disabled={isSubmitting}
                                className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {isSubmitting ? (
                                    <>
                                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                                        Checking Out...
                                    </>
                                ) : (
                                    <>
                                        <LogOut size={17} />
                                        Confirm Checkout
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
