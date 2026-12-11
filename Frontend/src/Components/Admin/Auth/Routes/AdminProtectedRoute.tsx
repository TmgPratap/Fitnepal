
import {
    Navigate,
    Outlet,
    useLocation,
} from "react-router-dom";

import { useAdminAuth } from "../Provider/AdminAuthProvider";

export default function AdminProtectedRoute() {
    const {
        isAuthenticated,
        isLoading,
    } = useAdminAuth();

    const location = useLocation();

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="flex flex-col items-center gap-3">
                    <div className="h-9 w-9 animate-spin rounded-full border-4 border-emerald-600 border-t-transparent" />

                    <p className="text-sm text-gray-500">
                        Verifying Admin session...
                    </p>
                </div>
            </div>
        );
    }

    if (!isAuthenticated) {
        return (
            <Navigate
                to="/admin/login"
                replace
                state={{
                    from: location,
                }}
            />
        );
    }

    return <Outlet />;
}
