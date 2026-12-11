
import { Plus, Search, X } from "lucide-react";
import type { MemberStatus, MembershipPlan } from "./memberTypes";

interface MemberToolbarProps {
    search: string;
    setSearch: (value: string) => void;
    status: string;
    setStatus: (value: string) => void;
    plan: string;
    setPlan: (value: string) => void;
    onAdd: () => void;
}

export default function MemberToolbar({
    search,
    setSearch,
    status,
    setStatus,
    plan,
    setPlan,
    onAdd,
}: MemberToolbarProps) {
    const hasFilters = search || status || plan;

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
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search name, email or ID..."
                        className="h-10 w-full rounded-lg border border-gray-200 bg-white pl-10 pr-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                    />
                </div>

                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-600 outline-none focus:border-emerald-500"
                >
                    <option value="">All Statuses</option>
                    {(["Active", "Pending", "Expired"] as MemberStatus[]).map(
                        (item) => (
                            <option key={item} value={item}>{item}</option>
                        )
                    )}
                </select>

                <select
                    value={plan}
                    onChange={(e) => setPlan(e.target.value)}
                    className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-600 outline-none focus:border-emerald-500"
                >
                    <option value="">All Plans</option>
                    {(["Basic", "Standard", "Premium"] as MembershipPlan[]).map(
                        (item) => (
                            <option key={item} value={item}>{item}</option>
                        )
                    )}
                </select>

                {hasFilters && (
                    <button
                        onClick={() => {
                            setSearch("");
                            setStatus("");
                            setPlan("");
                        }}
                        className="inline-flex h-10 items-center justify-center gap-1 rounded-lg px-3 text-sm text-gray-500 hover:bg-gray-100"
                    >
                        <X size={15} /> Clear
                    </button>
                )}
            </div>

            <button
                onClick={onAdd}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 text-sm font-medium text-white hover:bg-emerald-700"
            >
                <Plus size={18} />
                Add Member
            </button>
        </div>
    );
}
