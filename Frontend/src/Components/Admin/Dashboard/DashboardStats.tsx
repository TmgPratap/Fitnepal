
import {
    Users,
    UserCheck,
    Dumbbell,
    Wallet,
    TrendingUp,
    TrendingDown,
    type LucideIcon,
} from "lucide-react";

import { dashboardStats } from "./dashboardData";

const statIcons: Record<string, LucideIcon> = {
    "total-members": Users,
    "active-members": UserCheck,
    "total-trainers": Dumbbell,
    "monthly-revenue": Wallet,
};

export default function DashboardStats() {
    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {dashboardStats.map((stat) => {
                const Icon = statIcons[stat.id];
                const isUp = stat.trend === "up";
                const TrendIcon = isUp ? TrendingUp : TrendingDown;

                return (
                    <div
                        key={stat.id}
                        className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
                    >
                        <div className="flex items-center justify-between">
                            <p className="text-sm font-medium text-gray-500">
                                {stat.title}
                            </p>

                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                                <Icon size={20} />
                            </div>
                        </div>

                        <h2 className="mt-4 text-2xl font-bold text-gray-900">
                            {stat.value}
                        </h2>

                        <div className="mt-3 flex flex-wrap items-center gap-2">
                            <span
                                className={`inline-flex items-center gap-1 text-xs font-semibold ${isUp ? "text-emerald-600" : "text-red-500"
                                    }`}
                            >
                                <TrendIcon size={14} />
                                {stat.change}
                            </span>

                            <span className="text-xs text-gray-400">
                                {stat.description}
                            </span>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
