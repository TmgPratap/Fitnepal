
import { Search, X } from "lucide-react";

interface AttendanceToolbarProps {
    searchQuery: string;
    setSearchQuery: (value: string) => void;
    selectedStatus: string;
    setSelectedStatus: (value: string) => void;
    selectedDate: string;
    setSelectedDate: (value: string) => void;
}

export default function AttendanceToolbar({
    searchQuery,
    setSearchQuery,
    selectedStatus,
    setSelectedStatus,
    selectedDate,
    setSelectedDate,
}: AttendanceToolbarProps) {
    const clearFilters = () => {
        setSearchQuery("");
        setSelectedStatus("All");
        setSelectedDate("");
    };

    return (
        <div className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-4">
            <div className="relative">
                <Search
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search member name or email..."
                    className="h-10 w-full rounded-lg border border-gray-200 pl-10 pr-4 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none focus:border-emerald-500"
                >
                    <option value="All">All Status</option>
                    <option value="Present">Present</option>
                    <option value="Late">Late</option>
                    <option value="Absent">Absent</option>
                </select>

                <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="h-10 rounded-lg border border-gray-200 px-3 text-sm outline-none focus:border-emerald-500"
                />

                {(searchQuery || selectedStatus !== "All" || selectedDate) && (
                    <button
                        type="button"
                        onClick={clearFilters}
                        className="inline-flex h-10 items-center gap-2 px-3 text-sm font-medium text-gray-500 hover:text-gray-900"
                    >
                        <X size={15} />
                        Clear filters
                    </button>
                )}
            </div>
        </div>
    );
}
