import {
    Activity,
    Bell,
    CalendarCheck,
    CalendarDays,
    CreditCard,
    LayoutDashboard,
    UserRound,
    Dumbbell,
    X,
    LogOut,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";
import { useMemberAuth } from "../Auth/Provider/MemberAuthProvider";

interface MemberSidebarProps {
    mobileOpen: boolean;
    onClose: () => void;
}

const navigation = [
    {
        label: "Dashboard",
        path: "/member/dashboard",
        icon: LayoutDashboard,
    },
    {
        label: "My Profile",
        path: "/member/profile",
        icon: UserRound,
    },
    {
        label: "My Membership",
        path: "/member/membership",
        icon: CreditCard,
    },
    {
        label: "My Attendance",
        path: "/member/attendance",
        icon: CalendarCheck,
    },
    {
        label: "My Payments",
        path: "/member/payments",
        icon: CreditCard,
    },
    {
        label: "My Workout Plans",
        path: "/member/workout-plans",
        icon: Dumbbell,
    },
    {
        label: "Workout Sessions",
        path: "/member/workout-sessions",
        icon: Activity,
    },
    {
        label: "Trainer Bookings",
        path: "/member/trainer-bookings",
        icon: CalendarDays,
    },
    {
        label: "Workout Tracking",
        path: "/member/workout-tracking",
        icon: Activity,
    },
    {
        label: "My Notifications",
        path: "/member/notifications",
        icon: Bell,
    },
];

export default function MemberSidebar({
    mobileOpen,
    onClose,
}: MemberSidebarProps) {
    const navigate = useNavigate();
    const { logout } = useMemberAuth();

    const handleLogout = () => {
        logout();
        onClose();
        navigate("/member/login", { replace: true });
    };

    return (
        <>
            {mobileOpen && (
                <button
                    type="button"
                    aria-label="Close sidebar"
                    onClick={onClose}
                    className="fixed inset-0 z-40 bg-black/40 lg:hidden"
                />
            )}

            <aside
                className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-gray-200 bg-white transition-transform duration-300 lg:static lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                {/* Logo */}
                <div className="flex h-16 items-center justify-between border-b border-gray-100 px-5">
                    <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600 text-white">
                            <Dumbbell size={20} />
                        </div>

                        <div>
                            <h2 className="font-bold text-gray-900">
                                FitTrack
                            </h2>

                            <p className="text-[10px] font-medium uppercase tracking-wider text-gray-400">
                                Member Portal
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
                    >
                        <X size={19} />
                    </button>
                </div>

                {/* Navigation */}
                <div className="flex-1 overflow-y-auto px-3 py-5">
                    <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                        Member Menu
                    </p>

                    <nav className="space-y-1">
                        {navigation.map((item) => {
                            const Icon = item.icon;

                            return (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    onClick={onClose}
                                    className={({ isActive }) =>
                                        `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${isActive
                                            ? "bg-emerald-50 text-emerald-700"
                                            : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                                        }`
                                    }
                                >
                                    <Icon size={18} />
                                    {item.label}
                                </NavLink>
                            );
                        })}
                    </nav>
                </div>

                {/* Logout */}
                <div className="border-t border-gray-100 p-3">
                    <button
                        type="button"
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-red-50 hover:text-red-600"
                    >
                        <LogOut size={18} />
                        Sign Out
                    </button>
                </div>
            </aside>
        </>
    );
}