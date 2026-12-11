
import { Navigate, Route, Routes } from "react-router-dom";

import AdminLogin from "../Components/Admin/Auth/AdminLogin";
import { AdminAuthProvider } from "../Components/Admin/Auth/Provider/AdminAuthProvider";
import AdminProtectedRoute from "../Components/Admin/Auth/Routes/AdminProtectedRoute";

// Admin providers
import { EquipmentProvider } from "../Components/Admin/Equipment/Provider/EquipmentProvider";
import { MaintenanceProvider } from "../Components/Admin/Maintenance/Provider/MaintenanceProvider";
import { MembersProvider } from "../Components/Admin/Members/Provider/MembersProvider";
import { MembershipPlansProvider } from "../Components/Admin/MembershipPlans/Provider/MembershipPlansProvider";
import { TrainersProvider } from "../Components/Admin/Trainers/Provider/TrainersProvider";
import { AttendanceProvider } from "../Components/Admin/Attendance/Provider/AttendanceProvider";
import { PaymentsProvider } from "../Components/Admin/Payments/Provider/PaymentsProvider";
import { ExercisesProvider } from "../Components/Admin/Exercises/Provider/ExercisesProvider";
import { WorkoutPlansProvider } from "../Components/Admin/WorkoutPlans/Provider/WorkoutPlansProvider";
import { DailyWorkoutAssignmentsProvider } from "../Components/Admin/WorkoutPlans/Provider/DailyWorkoutAssignmentsProvider";
import { WorkoutSessionsProvider } from "../Components/Admin/WorkoutSessions/Provider/WorkoutSessionsProvider";
import { NotificationsProvider } from "../Components/Admin/Notifications/Provider/NotificationsProvider";

// Admin layout and dashboard
import AdminLayout from "../Components/Admin/Layout/AdminLayout";
import AdminDashboard from "../Components/Admin/Dashboard/AdminDashboard";

// Members
import MembersLayout from "../Components/Admin/Members/MembersLayout";
import MemberList from "../Components/Admin/Members/MemberList";
import MemberForm from "../Components/Admin/Members/MemberForm";
import MemberDetails from "../Components/Admin/Members/MemberDetails";

// Trainers
import TrainersLayout from "../Components/Admin/Trainers/TrainersLayout";
import TrainerList from "../Components/Admin/Trainers/TrainerList";
import TrainerForm from "../Components/Admin/Trainers/TrainerForm";
import TrainerDetails from "../Components/Admin/Trainers/TrainerDetails";

// Membership Plans
import MembershipPlansLayout from "../Components/Admin/MembershipPlans/MembershipPlansLayout";
import MembershipPlanList from "../Components/Admin/MembershipPlans/MembershipPlanList";
import MembershipPlanForm from "../Components/Admin/MembershipPlans/MembershipPlanForm";
import MembershipPlanDetails from "../Components/Admin/MembershipPlans/MembershipPlanDetails";

// Exercises
import ExercisesLayout from "../Components/Admin/Exercises/ExercisesLayout";
import ExerciseList from "../Components/Admin/Exercises/ExerciseList";
import ExerciseForm from "../Components/Admin/Exercises/ExerciseForm";
import ExerciseDetails from "../Components/Admin/Exercises/ExerciseDetails";

// Attendance
import AttendanceLayout from "../Components/Admin/Attendance/AttendanceLayout";
import AttendanceList from "../Components/Admin/Attendance/AttendanceList";
import AttendanceForm from "../Components/Admin/Attendance/AttendanceForm";
import AttendanceDetails from "../Components/Admin/Attendance/AttendanceDetails";

// Payments
import PaymentsLayout from "../Components/Admin/Payments/PaymentsLayout";
import PaymentList from "../Components/Admin/Payments/PaymentList";
import PaymentForm from "../Components/Admin/Payments/PaymentForm";
import PaymentDetails from "../Components/Admin/Payments/PaymentDetails";

// Workout Plans
import WorkoutPlansLayout from "../Components/Admin/WorkoutPlans/WorkoutPlansLayout";
import WorkoutPlanList from "../Components/Admin/WorkoutPlans/WorkoutPlanList";
import WorkoutPlanForm from "../Components/Admin/WorkoutPlans/WorkoutPlanForm";
import WorkoutPlanDetails from "../Components/Admin/WorkoutPlans/WorkoutPlanDetails";

//Daily Assignments
import DailyAssignmentsLayout from "../Components/Admin/WorkoutPlans/DailyAssignments/DailyAssignmentsLayout";
import DailyAssignmentList from "../Components/Admin/WorkoutPlans/DailyAssignments/DailyAssignmentList";
import DailyAssignmentForm from "../Components/Admin/WorkoutPlans/DailyAssignments/DailyAssignmentForm";
import DailyAssignmentDetails from "../Components/Admin/WorkoutPlans/DailyAssignments/DailyAssignmentDetails";

// Workout Sessions
import WorkoutSessionsLayout from "../Components/Admin/WorkoutSessions/WorkoutSessionsLayout";
import WorkoutSessionList from "../Components/Admin/WorkoutSessions/WorkoutSessionList";
import WorkoutSessionForm from "../Components/Admin/WorkoutSessions/WorkoutSessionForm";
import WorkoutSessionDetails from "../Components/Admin/WorkoutSessions/WorkoutSessionDetails";

// Equipment
import EquipmentLayout from "../Components/Admin/Equipment/EquipmentLayout";
import EquipmentList from "../Components/Admin/Equipment/EquipmentList";
import EquipmentForm from "../Components/Admin/Equipment/EquipmentForm";
import EquipmentDetails from "../Components/Admin/Equipment/EquipmentDetails";

// Maintenance
import MaintenanceLayout from "../Components/Admin/Maintenance/MaintenanceLayout";
import MaintenanceList from "../Components/Admin/Maintenance/MaintenanceList";
import MaintenanceForm from "../Components/Admin/Maintenance/MaintenanceForm";
import MaintenanceDetails from "../Components/Admin/Maintenance/MaintenanceDetails";

// Inventory
import InventoryLayout from "../Components/Admin/Inventory/InventoryLayout";
import InventoryList from "../Components/Admin/Inventory/InventoryList";
import InventoryForm from "../Components/Admin/Inventory/InventoryForm";
import InventoryDetails from "../Components/Admin/Inventory/InventoryDetails";

// Reports
import ReportsLayout from "../Components/Admin/Reports/ReportsLayout";
import ReportsDashboard from "../Components/Admin/Reports/ReportsDashboard";

// Notifications
import NotificationsLayout from "../Components/Admin/Notifications/NotificationsLayout";
import NotificationList from "../Components/Admin/Notifications/NotificationList";
import NotificationForm from "../Components/Admin/Notifications/NotificationForm";
import NotificationDetails from "../Components/Admin/Notifications/NotificationDetails";

// Settings
import SettingsLayout from "../Components/Admin/Settings/SettingsLayout";
import SettingsPage from "../Components/Admin/Settings/SettingsPage";


export default function AdminRoutes() {
    return (
        <AdminAuthProvider>
            <MembershipPlansProvider>
                <MembersProvider>
                    <TrainersProvider>
                        <AttendanceProvider>
                            <PaymentsProvider>
                                <ExercisesProvider>
                                    <WorkoutPlansProvider>
                                        <DailyWorkoutAssignmentsProvider>
                                            <WorkoutSessionsProvider>
                                                <NotificationsProvider>
                                                    <EquipmentProvider>
                                                        <MaintenanceProvider>

                                                            <Routes>
                                                                {/* Public Admin Login */}
                                                                <Route path="login" element={<AdminLogin />} />

                                                                {/* Protected Admin Routes */}
                                                                <Route element={<AdminProtectedRoute />}>
                                                                    <Route element={<AdminLayout />}>
                                                                        <Route
                                                                            index
                                                                            element={<Navigate to="dashboard" replace />}
                                                                        />

                                                                        {/* Dashboard */}
                                                                        <Route
                                                                            path="dashboard"
                                                                            element={<AdminDashboard />}
                                                                        />

                                                                        {/* Members */}
                                                                        <Route path="members" element={<MembersLayout />}>
                                                                            <Route index element={<MemberList />} />
                                                                            <Route path="new" element={<MemberForm />} />
                                                                            <Route path=":memberId" element={<MemberDetails />} />
                                                                            <Route path=":memberId/edit" element={<MemberForm />} />
                                                                        </Route>

                                                                        {/* Trainers */}
                                                                        <Route path="trainers" element={<TrainersLayout />}>
                                                                            <Route index element={<TrainerList />} />
                                                                            <Route path="new" element={<TrainerForm />} />
                                                                            <Route path=":trainerId" element={<TrainerDetails />} />
                                                                            <Route path=":trainerId/edit" element={<TrainerForm />} />
                                                                        </Route>

                                                                        {/* Membership Plans */}
                                                                        <Route
                                                                            path="membership-plans"
                                                                            element={<MembershipPlansLayout />}
                                                                        >
                                                                            <Route index element={<MembershipPlanList />} />
                                                                            <Route path="new" element={<MembershipPlanForm />} />
                                                                            <Route path=":planId" element={<MembershipPlanDetails />} />
                                                                            <Route path=":planId/edit" element={<MembershipPlanForm />} />
                                                                        </Route>

                                                                        {/*Daily Assignments */}
                                                                        <Route
                                                                            path="daily-assignments"
                                                                            element={<DailyAssignmentsLayout />}
                                                                        >
                                                                            <Route index element={<DailyAssignmentList />} />
                                                                            <Route path="new" element={<DailyAssignmentForm />} />
                                                                            <Route path=":assignmentId" element={<DailyAssignmentDetails />} />
                                                                            <Route
                                                                                path=":assignmentId/edit"
                                                                                element={<DailyAssignmentForm />}
                                                                            />
                                                                        </Route>

                                                                        {/* Exercises */}
                                                                        <Route path="exercises" element={<ExercisesLayout />}>
                                                                            <Route index element={<ExerciseList />} />
                                                                            <Route path="new" element={<ExerciseForm />} />
                                                                            <Route path=":exerciseId" element={<ExerciseDetails />} />
                                                                            <Route path=":exerciseId/edit" element={<ExerciseForm />} />
                                                                        </Route>

                                                                        {/* Attendance */}
                                                                        <Route path="attendance" element={<AttendanceLayout />}>
                                                                            <Route index element={<AttendanceList />} />
                                                                            <Route path="new" element={<AttendanceForm />} />
                                                                            <Route path=":attendanceId" element={<AttendanceDetails />} />
                                                                            <Route path=":attendanceId/edit" element={<AttendanceForm />} />
                                                                        </Route>

                                                                        {/* Payments */}
                                                                        <Route path="payments" element={<PaymentsLayout />}>
                                                                            <Route index element={<PaymentList />} />
                                                                            <Route path="new" element={<PaymentForm />} />
                                                                            <Route path=":paymentId" element={<PaymentDetails />} />
                                                                            <Route path=":paymentId/edit" element={<PaymentForm />} />
                                                                        </Route>

                                                                        {/* Workout Plans */}
                                                                        <Route path="workout-plans" element={<WorkoutPlansLayout />}>
                                                                            <Route index element={<WorkoutPlanList />} />
                                                                            <Route path="new" element={<WorkoutPlanForm />} />
                                                                            <Route path=":planId" element={<WorkoutPlanDetails />} />
                                                                            <Route path=":planId/edit" element={<WorkoutPlanForm />} />
                                                                        </Route>

                                                                        {/* Workout Sessions */}
                                                                        <Route path="workout-sessions" element={<WorkoutSessionsLayout />}>
                                                                            <Route index element={<WorkoutSessionList />} />
                                                                            <Route path="new" element={<WorkoutSessionForm />} />
                                                                            <Route path=":sessionId" element={<WorkoutSessionDetails />} />
                                                                            <Route path=":sessionId/edit" element={<WorkoutSessionForm />} />
                                                                        </Route>

                                                                        {/* Equipment */}
                                                                        <Route path="equipment" element={<EquipmentLayout />}>
                                                                            <Route index element={<EquipmentList />} />
                                                                            <Route path="new" element={<EquipmentForm />} />
                                                                            <Route path=":equipmentId" element={<EquipmentDetails />} />
                                                                            <Route path=":equipmentId/edit" element={<EquipmentForm />} />
                                                                        </Route>

                                                                        {/* Maintenance */}
                                                                        <Route path="maintenance" element={<MaintenanceLayout />}>
                                                                            <Route index element={<MaintenanceList />} />
                                                                            <Route path="new" element={<MaintenanceForm />} />
                                                                            <Route path=":maintenanceId" element={<MaintenanceDetails />} />
                                                                            <Route path=":maintenanceId/edit" element={<MaintenanceForm />} />
                                                                        </Route>

                                                                        {/* Inventory */}
                                                                        <Route path="inventory" element={<InventoryLayout />}>
                                                                            <Route index element={<InventoryList />} />
                                                                            <Route path="new" element={<InventoryForm />} />
                                                                            <Route path=":itemId" element={<InventoryDetails />} />
                                                                            <Route path=":itemId/edit" element={<InventoryForm />} />
                                                                        </Route>

                                                                        {/* Reports */}
                                                                        <Route path="reports" element={<ReportsLayout />}>
                                                                            <Route index element={<ReportsDashboard />} />
                                                                        </Route>

                                                                        {/* Notifications */}
                                                                        <Route
                                                                            path="notifications"
                                                                            element={<NotificationsLayout />}
                                                                        >
                                                                            <Route index element={<NotificationList />} />
                                                                            <Route path="new" element={<NotificationForm />} />
                                                                            <Route path=":notificationId" element={<NotificationDetails />} />
                                                                            <Route path=":notificationId/edit" element={<NotificationForm />} />
                                                                        </Route>

                                                                        {/* Settings */}
                                                                        <Route path="settings" element={<SettingsLayout />}>
                                                                            <Route index element={<SettingsPage />} />
                                                                        </Route>
                                                                    </Route>
                                                                </Route>
                                                            </Routes>
                                                        </MaintenanceProvider>
                                                    </EquipmentProvider>
                                                </NotificationsProvider>
                                            </WorkoutSessionsProvider>
                                        </DailyWorkoutAssignmentsProvider>
                                    </WorkoutPlansProvider>
                                </ExercisesProvider>
                            </PaymentsProvider>
                        </AttendanceProvider>
                    </TrainersProvider>
                </MembersProvider>
            </MembershipPlansProvider>
        </AdminAuthProvider>
    );
}