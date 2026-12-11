import { Plus, Search, X } from "lucide-react";
import type { WorkoutSessionStatus } from "./workoutSessionTypes";

interface WorkoutSessionToolbarProps {
    search: string;
    setSearch: (value: string) => void;
    status: string;
    setStatus: (value: string) => void;
    onAdd: () => void;
}

export default function WorkoutSessionToolbar({
    search,
    setSearch,
    status,
    setStatus,
    onAdd,
}: WorkoutSessionToolbarProps) {
    return (
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-1 flex-col gap-3 sm:flex-row">
                <div className="relative flex-1 sm:max-w-sm">
                    <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search sessions..."
                        className="h-10 w-full rounded-lg border border-gray-200 bg-white pl-10 pr-9 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10"
                    />
                    {search && (
                        <button
                            type="button"
                            onClick={() => setSearch("")}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                        >
                            <X size={16} />
                        </button>
                    )}
                </div>

                <select
                    value={status}
                    onChange={(event) => setStatus(event.target.value)}
                    className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-700 outline-none focus:border-emerald-500"
                >
                    <option value="All">All Statuses</option>
                    {(
                        [
                            "Scheduled",
                            "In Progress",
                            "Completed",
                            "Cancelled",
                        ] as WorkoutSessionStatus[]
                    ).map((item) => (
                        <option key={item} value={item}>
                            {item}
                        </option>
                    ))}
                </select>
            </div>

            <button
                type="button"
                onClick={onAdd}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 text-sm font-medium text-white transition hover:bg-emerald-700"
            >
                <Plus size={17} />
                Schedule Session
            </button>
        </div>
    );
}