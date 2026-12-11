
import {
    UserPlus,
    Wallet,
    Dumbbell,
    RefreshCw,
} from "lucide-react";

import { recentActivities } from "./dashboardData";

const activityIcons = {
    member: UserPlus,
    payment: Wallet,
    workout: Dumbbell,
    membership: RefreshCw,
};

const activityColors = {
    member: "bg-blue-50 text-blue-600",
    payment: "bg-emerald-50 text-emerald-600",
    workout: "bg-purple-50 text-purple-600",
    membership: "bg-amber-50 text-amber-600",
};

export default function RecentActivities() {
    return (
        <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="mb-5">
                <h2 className="text-lg font-semibold text-gray-900">
                    Recent Activities
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                    Latest activities in your gym.
                </p>
            </div>

            <div className="space-y-5">
                {recentActivities.map((activity) => {
                    const Icon = activityIcons[activity.type];

                    return (
                        <div key={activity.id} className="flex gap-3">
                            <div
                                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${activityColors[activity.type]}`}
                            >
                                <Icon size={18} />
                            </div>

                            <div className="min-w-0 flex-1">
                                <p className="text-sm font-semibold text-gray-800">
                                    {activity.title}
                                </p>

                                <p className="mt-1 text-xs leading-5 text-gray-500">
                                    {activity.description}
                                </p>

                                <p className="mt-1 text-xs text-gray-400">
                                    {activity.time}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
