import { Navigate, Outlet } from "react-router-dom";

import { useMemberAuth } from "./Provider/MemberAuthProvider";

export default function MemberProtectedRoute() {
    const {
        isAuthenticated,
        isLoading,
    } = useMemberAuth();

    // Wait until JWT session restoration finishes
    if (isLoading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-emerald-600 border-t-transparent" />
            </div>
        );
    }

    // Redirect unauthenticated users
    if (!isAuthenticated) {
        return (
            <Navigate
                to="/member/login"
                replace
            />
        );
    }

    return <Outlet />;
}