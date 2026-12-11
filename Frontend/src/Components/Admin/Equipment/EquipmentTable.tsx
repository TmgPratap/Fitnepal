import {
    Eye,
    MapPin,
    Pencil,
    Trash2,
    Wrench,
} from "lucide-react";

import type { Equipment } from "./equipmentTypes";

import {
    EquipmentConditionBadge,
    EquipmentStatusBadge,
} from "./EquipmentStatusBadge";

interface EquipmentTableProps {
    equipment: Equipment[];
    onView: (item: Equipment) => void;
    onEdit: (item: Equipment) => void;
    onDelete: (item: Equipment) => void;
}

const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-NP", {
        style: "currency",
        currency: "NPR",
        maximumFractionDigits: 0,
    }).format(amount);

export default function EquipmentTable({
    equipment,
    onView,
    onEdit,
    onDelete,
}: EquipmentTableProps) {
    return (
        <div className="overflow-x-auto">
            <table className="w-full min-w-237.5 text-left">
                <thead className="border-b border-gray-100 bg-gray-50/80">
                    <tr className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                        <th className="px-5 py-4">Equipment</th>
                        <th className="px-5 py-4">Category</th>
                        <th className="px-5 py-4">Quantity</th>
                        <th className="px-5 py-4">Condition</th>
                        <th className="px-5 py-4">Status</th>
                        <th className="px-5 py-4">Purchase Cost</th>
                        <th className="px-5 py-4 text-right">Actions</th>
                    </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                    {equipment.map((item) => (
                        <tr
                            key={item.id}
                            className="transition hover:bg-gray-50/70"
                        >
                            <td className="px-5 py-4">
                                <p className="text-sm font-semibold text-gray-900">
                                    {item.name}
                                </p>
                                <p className="mt-1 text-xs text-gray-500">
                                    {item.id} · {item.brand}
                                </p>
                                <div className="mt-1 flex items-center gap-1 text-xs text-gray-400">
                                    <MapPin size={12} />
                                    {item.location}
                                </div>
                            </td>

                            <td className="px-5 py-4 text-sm text-gray-700">
                                {item.category}
                            </td>

                            <td className="px-5 py-4 text-sm font-medium text-gray-800">
                                {item.quantity}
                            </td>

                            <td className="px-5 py-4">
                                <EquipmentConditionBadge
                                    condition={item.condition}
                                />
                            </td>

                            <td className="px-5 py-4">
                                <EquipmentStatusBadge status={item.status} />
                            </td>

                            <td className="px-5 py-4 text-sm text-gray-700">
                                {formatCurrency(item.purchaseCost)}
                            </td>

                            <td className="px-5 py-4">
                                <div className="flex justify-end gap-1">
                                    <button
                                        type="button"
                                        title="View equipment"
                                        onClick={() => onView(item)}
                                        className="rounded-lg p-2 text-gray-500 hover:bg-emerald-50 hover:text-emerald-700"
                                    >
                                        <Eye size={17} />
                                    </button>

                                    <button
                                        type="button"
                                        title="Edit equipment"
                                        onClick={() => onEdit(item)}
                                        className="rounded-lg p-2 text-gray-500 hover:bg-blue-50 hover:text-blue-700"
                                    >
                                        <Pencil size={16} />
                                    </button>

                                    <button
                                        type="button"
                                        title="Delete equipment"
                                        onClick={() => onDelete(item)}
                                        className="rounded-lg p-2 text-gray-500 hover:bg-red-50 hover:text-red-600"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}

                    {equipment.length === 0 && (
                        <tr>
                            <td colSpan={7} className="px-5 py-14 text-center">
                                <Wrench
                                    size={32}
                                    className="mx-auto text-gray-300"
                                />
                                <p className="mt-3 text-sm font-medium text-gray-700">
                                    No equipment found
                                </p>
                                <p className="mt-1 text-sm text-gray-500">
                                    Try changing your search or filters.
                                </p>
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}