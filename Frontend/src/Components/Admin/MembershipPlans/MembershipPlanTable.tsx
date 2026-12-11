import {
    Eye,
    Pencil,
    Trash2,
} from "lucide-react";

import type {
    MembershipPlan,
} from "./membershipPlanTypes";

import MembershipPlanStatusBadge from "./MembershipPlanStatusBadge";

interface MembershipPlanTableProps {
    plans: MembershipPlan[];

    onView: (id: string) => void;
    onEdit: (id: string) => void;
    onDelete: (id: string) => void;
}

export default function MembershipPlanTable({
    plans,
    onView,
    onEdit,
    onDelete,
}: MembershipPlanTableProps) {
    const formatPrice = (price: number) => {
        return new Intl.NumberFormat("en-NP").format(price);
    };

    return (
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
            <div className="overflow-x-auto">
                <table className="w-full min-w-212.5 text-left">
                    <thead className="border-b border-gray-200 bg-gray-50">
                        <tr>
                            <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                                Plan
                            </th>

                            <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                                Price
                            </th>

                            <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                                Duration
                            </th>

                            <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                                Features
                            </th>

                            <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                                Status
                            </th>

                            <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-gray-500">
                                Actions
                            </th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-100">
                        {plans.map((plan) => (
                            <tr
                                key={plan.id}
                                className="
                                    group
                                    transition-colors
                                    duration-150
                                    hover:bg-gray-50/70
                                "
                            >
                                <td className="px-5 py-4">
                                    <div>
                                        <p className="font-medium text-gray-900">
                                            {plan.name}
                                        </p>

                                        <p className="mt-0.5 max-w-xs truncate text-xs text-gray-500">
                                            {plan.description}
                                        </p>
                                    </div>
                                </td>

                                <td className="px-5 py-4">
                                    <span className="font-semibold text-gray-900">
                                        NPR{" "}
                                        {formatPrice(plan.price)}
                                    </span>
                                </td>

                                <td className="px-5 py-4 text-sm text-gray-600">
                                    {plan.duration}
                                </td>

                                <td className="px-5 py-4">
                                    <span className="text-sm text-gray-600">
                                        {plan.features.length}{" "}
                                        features
                                    </span>
                                </td>

                                <td className="px-5 py-4">
                                    <MembershipPlanStatusBadge
                                        status={plan.status}
                                    />
                                </td>

                                <td className="px-5 py-4">
                                    <div className="flex justify-end gap-1">
                                        <button
                                            type="button"
                                            title="View plan"
                                            onClick={() =>
                                                onView(plan.id)
                                            }
                                            className="
                                                rounded-lg p-2
                                                text-gray-500
                                                transition-all
                                                duration-200
                                                hover:bg-gray-100
                                                hover:text-gray-900
                                                active:scale-95
                                            "
                                        >
                                            <Eye size={16} />
                                        </button>

                                        <button
                                            type="button"
                                            title="Edit plan"
                                            onClick={() =>
                                                onEdit(plan.id)
                                            }
                                            className="
                                                rounded-lg p-2
                                                text-gray-500
                                                transition-all
                                                duration-200
                                                hover:bg-emerald-50
                                                hover:text-emerald-600
                                                active:scale-95
                                            "
                                        >
                                            <Pencil size={16} />
                                        </button>

                                        <button
                                            type="button"
                                            title="Delete plan"
                                            onClick={() =>
                                                onDelete(plan.id)
                                            }
                                            className="
                                                rounded-lg p-2
                                                text-gray-500
                                                transition-all
                                                duration-200
                                                hover:bg-red-50
                                                hover:text-red-600
                                                active:scale-95
                                            "
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}

                        {plans.length === 0 && (
                            <tr>
                                <td
                                    colSpan={6}
                                    className="px-5 py-12 text-center"
                                >
                                    <p className="text-sm font-medium text-gray-700">
                                        No membership plans found
                                    </p>

                                    <p className="mt-1 text-sm text-gray-500">
                                        Try changing your filters or
                                        create a new plan.
                                    </p>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}