import { Plus, Search, X } from "lucide-react";
import { Link } from "react-router-dom";

interface PaymentToolbarProps {
    searchQuery: string;
    setSearchQuery: (value: string) => void;
    selectedStatus: string;
    setSelectedStatus: (value: string) => void;
    selectedMethod: string;
    setSelectedMethod: (value: string) => void;
    selectedDate: string;
    setSelectedDate: (value: string) => void;
}

export default function PaymentToolbar({
    searchQuery,
    setSearchQuery,
    selectedStatus,
    setSelectedStatus,
    selectedMethod,
    setSelectedMethod,
    selectedDate,
    setSelectedDate,
}: PaymentToolbarProps) {
    const clearFilters = () => {
        setSearchQuery("");
        setSelectedStatus("All");
        setSelectedMethod("All");
        setSelectedDate("");
    };

    const hasFilters =
        searchQuery ||
        selectedStatus !== "All" ||
        selectedMethod !== "All" ||
        selectedDate;

    return (
        <div className="rounded-xl border border-gray-200 bg-white p-4">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div className="relative flex-1">
                    <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search member or transaction ID..."
                        className="h-10 w-full rounded-lg border border-gray-200 pl-10 pr-4 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                    />
                </div>

                <Link
                    to="/admin/payments/new"
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 text-sm font-medium text-white transition hover:bg-emerald-700"
                >
                    <Plus size={17} />
                    Record Payment
                </Link>
            </div>

            <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none focus:border-emerald-500"
                >
                    <option value="All">All Status</option>
                    <option value="Paid">Paid</option>
                    <option value="Pending">Pending</option>
                    <option value="Failed">Failed</option>
                    <option value="Refunded">Refunded</option>
                </select>

                <select
                    value={selectedMethod}
                    onChange={(e) => setSelectedMethod(e.target.value)}
                    className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none focus:border-emerald-500"
                >
                    <option value="All">All Methods</option>
                    <option value="Cash">Cash</option>
                    <option value="eSewa">eSewa</option>
                    <option value="Khalti">Khalti</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="Card">Card</option>
                </select>

                <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="h-10 rounded-lg border border-gray-200 px-3 text-sm outline-none focus:border-emerald-500"
                />

                {hasFilters && (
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