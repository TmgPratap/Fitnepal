
import { Outlet, useNavigate } from "react-router-dom";

import {
    LockKeyhole,
    CalendarCheck,
    CheckCircle2,
} from "lucide-react";

import { MemberWorkoutSessionsProvider } from "./Provider/MemberWorkoutSessionsProvider";
import { useMemberAttendance } from "../Attendance/Provider/MemberAttendanceProvider";

function WorkoutSessionsAccessGuard() {
    const {
        isCheckedIn,
        hasCheckedOut,
        isLoading,
    } = useMemberAttendance();

    const navigate = useNavigate();

    if (isLoading) {
        return (
            <div className="flex min-h-100 items-center justify-center">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-emerald-600 border-t-transparent" />
            </div>
        );
    }

    // Member has already completed today's gym session.
    if (hasCheckedOut) {
        return (
            <div className="flex min-h-100 items-center justify-center">
                <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50">
                        <CheckCircle2
                            size={32}
                            className="text-emerald-600"
                        />
                    </div>

                    <h2 className="mt-5 text-xl font-bold text-gray-900">
                        Today's Gym Session Completed!
                    </h2>

                    <p className="mt-2 text-sm leading-6 text-gray-500">
                        Great job staying consistent with your fitness
                        journey. Your gym session has ended for today.
                    </p>

                    <div className="mt-6 rounded-xl border border-emerald-100 bg-emerald-50 p-4">
                        <div className="flex items-center justify-center gap-2 text-sm font-semibold text-emerald-700">
                            <LockKeyhole size={17} />
                            Workout Sessions Locked
                        </div>

                        <p className="mt-2 text-xs leading-5 text-emerald-700">
                            Check in tomorrow to access your next
                            workout session.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => navigate("/member/attendance")}
                        className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                    >
                        <CalendarCheck size={18} />
                        View Attendance
                    </button>
                </div>
            </div>
        );
    }

    // Member has not checked in yet.
    if (!isCheckedIn) {
        return (
            <div className="flex min-h-100 items-center justify-center">
                <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-50">
                        <LockKeyhole
                            size={30}
                            className="text-amber-600"
                        />
                    </div>

                    <h2 className="mt-5 text-xl font-bold text-gray-900">
                        Workout Sessions Locked
                    </h2>

                    <p className="mt-2 text-sm leading-6 text-gray-500">
                        You need to check in at the gym before accessing
                        your workout sessions. Once you check in, your
                        workout sessions will become available.
                    </p>

                    <button
                        type="button"
                        onClick={() => navigate("/member/attendance")}
                        className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
                    >
                        <CalendarCheck size={18} />
                        Go to Attendance
                    </button>
                </div>
            </div>
        );
    }

    return <Outlet />;
}

export default function MemberWorkoutSessionsLayout() {
    return (
        <MemberWorkoutSessionsProvider>
            <WorkoutSessionsAccessGuard />
        </MemberWorkoutSessionsProvider>
    );
}
