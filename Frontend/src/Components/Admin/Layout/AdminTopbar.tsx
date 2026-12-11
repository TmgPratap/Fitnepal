
import {
    Menu,
    Search,
    Bell,
    ChevronDown,
} from "lucide-react";

interface AdminTopbarProps {
    onOpenMobile: () => void;
}

export default function AdminTopbar({
    onOpenMobile,
}: AdminTopbarProps) {
    return (
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 md:px-6">
            {/* Left */}
            <div className="flex items-center gap-3">
                <button
                    onClick={onOpenMobile}
                    className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
                    aria-label="Open navigation"
                >
                    <Menu size={21} />
                </button>

                <div className="relative hidden w-72 md:block">
                    <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                        type="search"
                        placeholder="Search anything..."
                        className="h-10 w-full rounded-lg border border-gray-200 bg-gray-50 pl-10 pr-4 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                    />
                </div>
            </div>

            {/* Right */}
            <div className="flex items-center gap-3">
                <button
                    className="relative rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                    aria-label="Notifications"
                >
                    <Bell size={20} />
                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
                </button>

                <div className="h-8 w-px bg-gray-200" />

                <button className="flex items-center gap-2 rounded-lg p-1.5 hover:bg-gray-50">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 text-sm font-semibold text-emerald-700">
                        A
                    </div>

                    <div className="hidden text-left sm:block">
                        <p className="text-sm font-semibold text-gray-800">
                            Admin User
                        </p>
                        <p className="text-xs text-gray-500">Administrator</p>
                    </div>

                    <ChevronDown size={16} className="hidden text-gray-400 sm:block" />
                </button>
            </div>
        </header>
    );
}
