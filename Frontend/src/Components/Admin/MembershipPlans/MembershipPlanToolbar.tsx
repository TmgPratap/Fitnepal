import { Plus, Search, X } from "lucide-react";
import { Button } from "../../UI";

interface MembershipPlanToolbarProps {
    search: string;
    setSearch: (value: string) => void;

    status: string;
    setStatus: (value: string) => void;

    onAdd: () => void;
}

export default function MembershipPlanToolbar({
    search,
    setSearch,
    status,
    setStatus,
    onAdd,
}: MembershipPlanToolbarProps) {
    const hasFilters = search || status;

    const clearFilters = () => {
        setSearch("");
        setStatus("");
    };

    return (
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative">
                    <Search
                        size={17}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                        value={search}
                        onChange={(event) =>
                            setSearch(event.target.value)
                        }
                        placeholder="Search plans..."
                        className="
                            h-10 w-full rounded-lg
                            border border-gray-200
                            bg-white
                            pl-9 pr-3
                            text-sm text-gray-700
                            outline-none
                            transition-all
                            duration-200
                            placeholder:text-gray-400
                            focus:border-emerald-500
                            focus:ring-2
                            focus:ring-emerald-500/10
                            sm:w-64
                        "
                    />
                </div>

                <select
                    value={status}
                    onChange={(event) =>
                        setStatus(event.target.value)
                    }
                    className="
                        h-10 rounded-lg
                        border border-gray-200
                        bg-white
                        px-3
                        text-sm text-gray-700
                        outline-none
                        transition-all
                        duration-200
                        focus:border-emerald-500
                        focus:ring-2
                        focus:ring-emerald-500/10
                    "
                >
                    <option value="">All Status</option>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                </select>

                {hasFilters && (
                    <button
                        type="button"
                        onClick={clearFilters}
                        className="
                            inline-flex h-10
                            items-center gap-1.5
                            px-2
                            text-sm text-gray-500
                            transition-colors
                            duration-200
                            hover:text-gray-800
                        "
                    >
                        <X size={15} />
                        Clear
                    </button>
                )}
            </div>

            <Button
                leftIcon={<Plus size={17} />}
                onClick={onAdd}
            >
                Add Plan
            </Button>
        </div>
    );
}