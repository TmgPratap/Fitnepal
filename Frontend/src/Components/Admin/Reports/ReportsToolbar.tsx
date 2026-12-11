import { Download, CalendarDays } from "lucide-react";

import type { ReportDateRange } from "./reportTypes";

interface ReportsToolbarProps {
    dateRange: ReportDateRange;
    onDateRangeChange: (range: ReportDateRange) => void;
    onExport: () => void;
}

export default function ReportsToolbar({
    dateRange,
    onDateRangeChange,
    onExport,
}: ReportsToolbarProps) {
    return (
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2">
                <CalendarDays size={18} className="text-gray-400" />

                <select
                    value={dateRange}
                    onChange={(event) =>
                        onDateRangeChange(event.target.value as ReportDateRange)
                    }
                    className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-700 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10"
                >
                    <option value="30d">Last 30 days</option>
                    <option value="90d">Last 90 days</option>
                    <option value="6m">Last 6 months</option>
                    <option value="12m">Last 12 months</option>
                </select>
            </div>

            <button
                type="button"
                onClick={onExport}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 text-sm font-medium text-white transition hover:bg-emerald-700"
            >
                <Download size={16} />
                Export CSV
            </button>
        </div>
    );
}