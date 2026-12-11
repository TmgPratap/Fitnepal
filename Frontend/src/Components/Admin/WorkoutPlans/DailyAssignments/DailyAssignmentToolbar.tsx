import { Dumbbell, Search, SlidersHorizontal, X } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "../../../UI";

import type {
    DailyWorkoutAssignmentStatus,
} from "../../../../Services/api/dailyWorkoutAssignmentApi";

interface DailyAssignmentToolbarProps {
    searchQuery: string;
    setSearchQuery: (value: string) => void;

    selectedStatus: DailyWorkoutAssignmentStatus | "All";
    setSelectedStatus: (
        value: DailyWorkoutAssignmentStatus | "All"
    ) => void;

    selectedDate: string;
    setSelectedDate: (value: string) => void;
}

export default function DailyAssignmentToolbar({
    searchQuery,
    setSearchQuery,
    selectedStatus,
    setSelectedStatus,
    selectedDate,
    setSelectedDate,
}: DailyAssignmentToolbarProps) {
    const hasFilters =
        searchQuery !== "" ||
        selectedStatus !== "All" ||
        selectedDate !== "";

    const clearFilters = () => {
        setSearchQuery("");
        setSelectedStatus("All");
        setSelectedDate("");
    };

    const selectClass =
        "h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-700 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10";

    return (
        <div className="mb-5 space-y-4">
            <div className="flex flex-col justify-between gap-3 sm:flex-row">

                <div className="relative w-full sm:max-w-sm">
                    <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search member, trainer, or plan..."
                        className="h-10 w-full rounded-lg border border-gray-200 bg-white pl-10 pr-4 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10"
                    />
                </div>

                <Link to="/admin/daily-assignments/new">
                    <Button className="w-full sm:w-auto">
                        <Dumbbell size={17} className="mr-2" />
                        Assign Workout
                    </Button>
                </Link>
            </div>

            <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                    <SlidersHorizontal size={16} />
                    Filters
                </div>

                <select
                    value={selectedStatus}
                    onChange={(e) =>
                        setSelectedStatus(
                            e.target.value as DailyWorkoutAssignmentStatus | "All"
                        )
                    }
                    className={selectClass}
                >
                    <option value="All">All Status</option>
                    <option value="Assigned">Assigned</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                    <option value="Missed">Missed</option>
                </select>

                <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    aria-label="Filter by scheduled date"
                    className={selectClass}
                />

                {hasFilters && (
                    <button
                        type="button"
                        onClick={clearFilters}
                        className="inline-flex h-10 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-800"
                    >
                        <X size={15} />
                        Clear filters
                    </button>
                )}
            </div>

        </div>
    );
}
