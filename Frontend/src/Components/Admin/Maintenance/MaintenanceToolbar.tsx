
import { Plus, Search, X } from "lucide-react";
import type {
    MaintenancePriority,
    MaintenanceStatus,
    MaintenanceType,
} from "./maintenanceTypes";

interface MaintenanceToolbarProps {
    search: string;
    onSearchChange: (value: string) => void;
    type: string;
    onTypeChange: (value: string) => void;
    priority: string;
    onPriorityChange: (value: string) => void;
    status: string;
    onStatusChange: (value: string) => void;
    onAdd: () => void;
}

export default function MaintenanceToolbar({
    search,
    onSearchChange,
    type,
    onTypeChange,
    priority,
    onPriorityChange,
    status,
    onStatusChange,
    onAdd,
}: MaintenanceToolbarProps) {
    const types: MaintenanceType[] = [
        "Preventive",
        "Corrective",
        "Inspection",
    ];

    const priorities: MaintenancePriority[] = [
        "Low",
        "Medium",
        "High",
        "Critical",
    ];

    const statuses: MaintenanceStatus[] = [
        "Pending",
        "In Progress",
        "Completed",
        "Cancelled",
    ];

    return (
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:flex-wrap">
                <div className="relative flex-1 sm:min-w-52 sm:max-w-sm">
                    <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                        value={search}
                        onChange={(e) => onSearchChange(e.target.value)}
                        placeholder="Search maintenance..."
                        className="h-10 w-full rounded-lg border border-gray-200 bg-white pl-10 pr-9 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10"
                    />

                    {search && (
                        <button
                            type="button"
                            onClick={() => onSearchChange("")}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                        >
                            <X size={16} />
                        </button>
                    )}
                </div>

                <select
                    value={type}
                    onChange={(e) => onTypeChange(e.target.value)}
                    className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-700 outline-none focus:border-emerald-500"
                >
                    <option value="All">All Types</option>
                    {types.map((item) => (
                        <option key={item} value={item}>
                            {item}
                        </option>
                    ))}
                </select>

                <select
                    value={priority}
                    onChange={(e) => onPriorityChange(e.target.value)}
                    className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-700 outline-none focus:border-emerald-500"
                >
                    <option value="All">All Priorities</option>
                    {priorities.map((item) => (
                        <option key={item} value={item}>
                            {item}
                        </option>
                    ))}
                </select>

                <select
                    value={status}
                    onChange={(e) => onStatusChange(e.target.value)}
                    className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-700 outline-none focus:border-emerald-500"
                >
                    <option value="All">All Statuses</option>
                    {statuses.map((item) => (
                        <option key={item} value={item}>
                            {item}
                        </option>
                    ))}
                </select>
            </div>

            <button
                type="button"
                onClick={onAdd}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 text-sm font-medium text-white hover:bg-emerald-700"
            >
                <Plus size={17} />
                Add Maintenance
            </button>
        </div>
    );
}
