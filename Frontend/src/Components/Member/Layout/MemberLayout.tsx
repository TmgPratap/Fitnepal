import { useState } from "react";
import { Navigate, Outlet } from "react-router-dom";

import MemberSidebar from "./MemberSidebar";
import MemberTopbar from "./MemberTopbar";
import { useMemberAuth } from "../Auth/Provider/MemberAuthProvider";
import { MemberAttendanceProvider } from "../Attendance/Provider/MemberAttendanceProvider";

export default function MemberLayout() {
    const { isAuthenticated } = useMemberAuth();
    const [mobileOpen, setMobileOpen] = useState(false);

    if (!isAuthenticated) {
        return <Navigate to="/member/login" replace />;
    }

    return (
        <MemberAttendanceProvider>
            <div className="flex min-h-screen bg-gray-50">
                <MemberSidebar
                    mobileOpen={mobileOpen}
                    onClose={() => setMobileOpen(false)}
                />

                <div className="flex min-w-0 flex-1 flex-col">
                    <MemberTopbar
                        onMenuClick={() => setMobileOpen(true)}
                    />

                    <main className="flex-1 p-4 sm:p-6 lg:p-8">
                        <div className="mx-auto w-full max-w-7xl">
                            <Outlet />
                        </div>
                    </main>
                </div>
            </div>
        </MemberAttendanceProvider>
    );
}