import type {
    EquipmentStatus,
    EquipmentCondition,
} from "./equipmentTypes";

const statusStyles: Record<EquipmentStatus, string> = {
    Available: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
    "In Use": "bg-blue-50 text-blue-700 ring-blue-600/20",
    "Under Maintenance": "bg-amber-50 text-amber-700 ring-amber-600/20",
    Retired: "bg-red-50 text-red-700 ring-red-600/20",
};

const conditionStyles: Record<EquipmentCondition, string> = {
    Excellent: "bg-emerald-50 text-emerald-700",
    Good: "bg-blue-50 text-blue-700",
    Fair: "bg-amber-50 text-amber-700",
    Poor: "bg-red-50 text-red-700",
};

export function EquipmentStatusBadge({
    status,
}: {
    status: EquipmentStatus;
}) {
    return (
        <span
            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${statusStyles[status]}`}
        >
            {status}
        </span>
    );
}

export function EquipmentConditionBadge({
    condition,
}: {
    condition: EquipmentCondition;
}) {
    return (
        <span
            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${conditionStyles[condition]}`}
        >
            {condition}
        </span>
    );
}