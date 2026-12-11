import type { LucideIcon } from "lucide-react";
import { TrendingDown, TrendingUp } from "lucide-react";

interface ReportStatCardProps {
    title: string;
    value: string;
    change: string;
    positive?: boolean;
    icon: LucideIcon;
    iconColor: string;
}

export default function ReportStatCard({
    title,
    value,
    change,
    positive = true,
    icon: Icon,
    iconColor,
}: ReportStatCardProps) {
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-5">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm font-medium text-gray-500">{title}</p>
                    <h3 className="mt-2 text-2xl font-semibold text-gray-900">
                        {value}
                    </h3>
                </div>

                <div className={`rounded-lg p-2.5 ${iconColor}`}>
                    <Icon size={20} />
                </div>
            </div>

            <div className="mt-4 flex items-center gap-1.5">
                {positive ? (
                    <TrendingUp size={15} className="text-emerald-600" />
                ) : (
                    <TrendingDown size={15} className="text-red-500" />
                )}

                <span
                    className={`text-xs font-semibold ${positive ? "text-emerald-600" : "text-red-500"
                        }`}
                >
                    {change}
                </span>

                <span className="text-xs text-gray-400">
                    compared to previous period
                </span>
            </div>
        </div>
    );
}