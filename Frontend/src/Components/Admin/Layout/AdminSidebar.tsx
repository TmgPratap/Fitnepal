
import { NavLink } from "react-router-dom";
import { ChevronLeft, ChevronRight, Activity, X } from "lucide-react";

import { adminNavigation } from "./adminNavigation";

interface AdminSidebarProps {
    collapsed: boolean;
    onToggle: () => void;
    mobileOpen: boolean;
    onCloseMobile: () => void;
}

export default function AdminSidebar({
    collapsed,
    onToggle,
    mobileOpen,
    onCloseMobile,
}: AdminSidebarProps) {
    return (
        <>
            {/* Mobile overlay */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/40 lg:hidden"
                    onClick={onCloseMobile}
                />
            )}

            <aside
                className={`
          fixed inset-y-0 left-0 z-50 flex flex-col
          border-r border-gray-200 bg-white
          transition-all duration-300
          lg:static lg:translate-x-0
          ${collapsed ? "lg:w-19" : "lg:w-65"}
          ${mobileOpen ? "translate-x-0 w-65" : "-translate-x-full lg:translate-x-0"}
        `}
            >
                {/* Logo */}
                <div className="flex h-16 items-center justify-between border-b border-gray-100 px-4">
                    <div className="flex items-center gap-3 overflow-hidden">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                            <Activity size={23} />
                        </div>

                        {(!collapsed || mobileOpen) && (
                            <div className="whitespace-nowrap">
                                <h1 className="font-bold text-gray-900">FitTrack</h1>
                                <p className="text-xs text-gray-500">Nepal</p>
                            </div>
                        )}
                    </div>

                    <button
                        onClick={onCloseMobile}
                        className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
                        aria-label="Close navigation"
                    >
                        <X size={19} />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
                    {!collapsed && (
                        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                            Main Menu
                        </p>
                    )}

                    {adminNavigation.map((item) => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end
                                onClick={onCloseMobile}
                                title={collapsed ? item.label : undefined}
                                className={({ isActive }) => `
                  flex items-center gap-3 rounded-lg px-3 py-2.5
                  text-sm font-medium transition-colors
                  ${isActive
                                        ? "bg-emerald-50 text-emerald-700"
                                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                                    }
                  ${collapsed ? "lg:justify-center" : ""}
                `}
                            >
                                <Icon size={19} className="shrink-0" />

                                {(!collapsed || mobileOpen) && (
                                    <span className="whitespace-nowrap">{item.label}</span>
                                )}
                            </NavLink>
                        );
                    })}
                </nav>

                {/* Collapse button */}
                <div className="hidden border-t border-gray-100 p-3 lg:block">
                    <button
                        onClick={onToggle}
                        className="flex w-full items-center justify-center gap-2 rounded-lg p-2 text-sm text-gray-500 hover:bg-gray-100"
                    >
                        {collapsed ? (
                            <ChevronRight size={19} />
                        ) : (
                            <>
                                <ChevronLeft size={19} />
                                <span>Collapse Sidebar</span>
                            </>
                        )}
                    </button>
                </div>

                {/* Footer */}
                <div className="border-t border-gray-100 p-3">
                    {(!collapsed || mobileOpen) && (
                        <div className="rounded-lg bg-emerald-50 p-3">
                            <p className="text-xs font-semibold text-emerald-800">
                                FitTrack Nepal
                            </p>
                            <p className="mt-1 text-xs text-emerald-700">
                                Gym Management System
                            </p>
                        </div>
                    )}
                </div>
            </aside>
        </>
    );
}
