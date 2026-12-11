import {
    Bell,
    Menu,
    UserRound,
} from "lucide-react";

import { useMemberAuth } from "../Auth/Provider/MemberAuthProvider";

import { useNavigate } from "react-router-dom";

interface MemberTopbarProps {
    onMenuClick: () => void;
}

export default function MemberTopbar({
    onMenuClick,
}: MemberTopbarProps) {
    const { currentMember } = useMemberAuth();
    const navigate = useNavigate();

    const initials = currentMember?.name
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    return (
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 sm:px-6">
            <div className="flex items-center gap-3">
                <button
                    type="button"
                    onClick={onMenuClick}
                    className="rounded-lg p-2 text-gray-600 transition hover:bg-gray-100 lg:hidden"
                    aria-label="Open navigation"
                >
                    <Menu size={21} />
                </button>

                <div>
                    <h1 className="text-sm font-semibold text-gray-900 sm:text-base">
                        Member Portal
                    </h1>

                    <p className="hidden text-xs text-gray-500 sm:block">
                        Manage your fitness journey
                    </p>
                </div>
            </div>

            <div className="flex items-center gap-3 sm:gap-5">
                <button
                    type="button"
                    onClick={() => navigate("/member/notifications")}
                    className="relative rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-emerald-600"
                    aria-label="Notifications"
                >
                    <Bell size={20} />
                </button>

                <button
                    type="button"
                    onClick={() => navigate("/member/profile")}
                    className="flex items-center gap-2 rounded-lg p-1.5 transition hover:bg-gray-50"
                >
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 text-sm font-semibold text-emerald-700">
                        {initials || <UserRound size={18} />}
                    </div>

                    <div className="hidden text-left sm:block">
                        <p className="text-sm font-semibold text-gray-800">
                            {currentMember?.name}
                        </p>

                        <p className="text-xs text-gray-500">
                            Member
                        </p>
                    </div>
                </button>
            </div>
        </header>
    );
}