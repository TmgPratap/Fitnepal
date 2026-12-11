
import { useState } from "react";
import { Outlet } from "react-router-dom";

import AdminSidebar from "./AdminSidebar";
import AdminTopbar from "./AdminTopbar";
import PageTransition from "../../Common/PageTransition";

export default function AdminLayout() {
    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <div className="flex min-h-screen bg-gray-50">
            <AdminSidebar
                collapsed={collapsed}
                onToggle={() => setCollapsed((prev) => !prev)}
                mobileOpen={mobileOpen}
                onCloseMobile={() => setMobileOpen(false)}
            />

            <div className="flex min-w-0 flex-1 flex-col">
                <AdminTopbar
                    onOpenMobile={() => setMobileOpen(true)}
                />

                <main className="flex-1 p-4 md:p-6 lg:p-8">
                        <PageTransition>
                            <Outlet />
                        </PageTransition>
                </main>
            </div>
        </div>
    );
}
