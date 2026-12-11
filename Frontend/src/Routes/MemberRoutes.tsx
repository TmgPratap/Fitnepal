
import { Navigate, Route, Routes } from "react-router-dom";

import { MemberAuthProvider } from "../Components/Member/Auth/Provider/MemberAuthProvider";
import MemberProtectedRoute from "../Components/Member/Auth/MemberProtectedRoute";

import MemberLogin from "../Components/Member/Auth/MemberLogin";
import MemberLayout from "../Components/Member/Layout/MemberLayout";
import MemberDashboard from "../Components/Member/Dashboard/MemberDashboard";

// Attendance
import MemberAttendancePage from "../Components/Member/Attendance/MemberAttendancePage";

// Trainer Booking
import TrainerBookingsLayout from "../Components/Member/TrainerBookings/TrainerBookingsLayout";
import MemberTrainerBookingsPage from "../Components/Member/TrainerBookings/MemberTrainerBookingsPage";
import BookTrainerPage from "../Components/Member/TrainerBookings/BookTrainerPage";

// Workout Plans
import MemberWorkoutPlansLayout from "../Components/Member/WorkoutPlans/MemberWorkoutPlansLayout";
import MemberWorkoutPlansPage from "../Components/Member/WorkoutPlans/MemberWorkoutPlansPage";

// Workout Sessions
import MemberWorkoutSessionsLayout from "../Components/Member/WorkoutSessions/MemberWorkoutSessionsLayout";
import MemberWorkoutSessionsPage from "../Components/Member/WorkoutSessions/MemberWorkoutSessionsPage";
import WorkoutSessionDetailPage from "../Components/Member/WorkoutSessions/WorkoutSessionDetailPage";

export default function MemberRoutes() {
    return (
        <MemberAuthProvider>
            <Routes>
                {/* Public Member Login */}
                <Route path="login" element={<MemberLogin />} />

                {/* Protected Member Routes */}
                <Route element={<MemberProtectedRoute />}>
                    <Route element={<MemberLayout />}>
                        <Route
                            index
                            element={<Navigate to="dashboard" replace />}
                        />

                        <Route
                            path="dashboard"
                            element={<MemberDashboard />}
                        />

                        {/* Attendance */}
                        <Route
                            path="attendance"
                            element={<MemberAttendancePage />}
                        />

                        {/* Trainer Booking */}
                        <Route
                            path="trainer-bookings"
                            element={<TrainerBookingsLayout />}
                        >
                            <Route
                                index
                                element={<MemberTrainerBookingsPage />}
                            />
                            <Route
                                path="book"
                                element={<BookTrainerPage />}
                            />
                        </Route>

                        {/* Workout Plans */}
                        <Route
                            path="workout-plans"
                            element={<MemberWorkoutPlansLayout />}
                        >
                            <Route
                                index
                                element={<MemberWorkoutPlansPage />}
                            />
                        </Route>

                        {/* Workout Sessions */}
                        <Route
                            path="workout-sessions"
                            element={<MemberWorkoutSessionsLayout />}
                        >
                            <Route
                                index
                                element={<MemberWorkoutSessionsPage />}
                            />
                            <Route
                                path="session"
                                element={<WorkoutSessionDetailPage />}
                            />
                            <Route
                                path=":sessionId"
                                element={<WorkoutSessionDetailPage />}
                            />
                        </Route>
                    </Route>
                </Route>
            </Routes>
        </MemberAuthProvider>
    );
}
