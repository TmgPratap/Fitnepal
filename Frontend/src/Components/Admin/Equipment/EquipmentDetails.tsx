
import {
    ArrowLeft,
    CalendarDays,
    MapPin,
    Package,
    Pencil,
    Wrench,
} from "lucide-react";

import { useNavigate, useParams } from "react-router-dom";

import { useEquipment } from "./Provider/EquipmentProvider";

import {
    EquipmentConditionBadge,
    EquipmentStatusBadge,
} from "./EquipmentStatusBadge";

function DetailItem({
    label,
    value,
    icon: Icon,
}: {
    label: string;
    value: string;
    icon?: typeof Package;
}) {
    return (
        <div>
            <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                {label}
            </p>

            <div className="mt-2 flex items-center gap-2 text-sm font-medium text-gray-800">
                {Icon && <Icon size={16} className="text-gray-400" />}
                {value || "—"}
            </div>
        </div>
    );
}

const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-NP", {
        style: "currency",
        currency: "NPR",
        maximumFractionDigits: 0,
    }).format(amount);

const formatDate = (date: string) => {
    if (!date) return "Not recorded";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-NP", {
        day: "2-digit",
        month: "long",
        year: "numeric",
    });
};

export default function EquipmentDetails() {
    const navigate = useNavigate();
    const { equipmentId } = useParams();

    const {
        getEquipment,
        isLoading,
        error,
        refreshEquipment,
    } = useEquipment();

    const item = equipmentId ? getEquipment(equipmentId) : undefined;

    if (isLoading) {
        return (
            <div className="flex min-h-75 items-center justify-center">
                <div className="text-center">
                    <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-emerald-600 border-t-transparent" />

                    <p className="mt-3 text-sm text-gray-500">
                        Loading equipment details...
                    </p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex min-h-75 flex-col items-center justify-center gap-3">
                <p className="text-sm text-red-600">{error}</p>

                <button
                    type="button"
                    onClick={() => void refreshEquipment()}
                    className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
                >
                    Try Again
                </button>
            </div>
        );
    }

    if (!item) {
        return (
            <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
                <h2 className="text-lg font-semibold text-gray-900">
                    Equipment not found
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                    This equipment record may have been deleted.
                </p>

                <button
                    type="button"
                    onClick={() => navigate("/admin/equipment")}
                    className="mt-5 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
                >
                    Back to Equipment
                </button>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-5xl space-y-6">
            <button
                type="button"
                onClick={() => navigate("/admin/equipment")}
                className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900"
            >
                <ArrowLeft size={17} />
                Back to Equipment
            </button>

            <div className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div>
                    <div className="flex flex-wrap items-center gap-3">
                        <h1 className="text-2xl font-bold text-gray-900">
                            {item.name}
                        </h1>

                        <EquipmentStatusBadge status={item.status} />
                    </div>

                    <p className="mt-2 text-sm text-gray-500">
                        Equipment ID: {item.id}
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() =>
                        navigate(`/admin/equipment/${item.id}/edit`)
                    }
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 text-sm font-medium text-white hover:bg-emerald-700"
                >
                    <Pencil size={16} />
                    Edit Equipment
                </button>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
                <div className="space-y-5 lg:col-span-2">
                    <div className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
                        <h2 className="font-semibold text-gray-900">
                            Equipment Information
                        </h2>

                        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                            <DetailItem label="Equipment Name" value={item.name} icon={Package} />
                            <DetailItem label="Category" value={item.category} />
                            <DetailItem label="Brand" value={item.brand} />
                            <DetailItem label="Model" value={item.model} />
                            <DetailItem label="Location" value={item.location} icon={MapPin} />
                            <DetailItem label="Quantity" value={String(item.quantity)} />
                            <DetailItem label="Purchase Date" value={formatDate(item.purchaseDate)} icon={CalendarDays} />
                            <DetailItem label="Purchase Cost" value={formatCurrency(item.purchaseCost)} />
                            <DetailItem label="Created At" value={formatDate(item.createdAt)} icon={CalendarDays} />
                        </div>
                    </div>

                    <div className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
                        <div className="flex items-center gap-2">
                            <Wrench size={19} className="text-emerald-600" />

                            <h2 className="font-semibold text-gray-900">
                                Maintenance Information
                            </h2>
                        </div>

                        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                            <DetailItem
                                label="Last Maintenance"
                                value={formatDate(item.lastMaintenance)}
                                icon={CalendarDays}
                            />

                            <DetailItem
                                label="Next Maintenance"
                                value={formatDate(item.nextMaintenance)}
                                icon={CalendarDays}
                            />
                        </div>

                        <div className="mt-6 border-t border-gray-100 pt-5">
                            <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                Current Condition
                            </p>

                            <div className="mt-2">
                                <EquipmentConditionBadge condition={item.condition} />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-5">
                    <div className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
                        <h2 className="font-semibold text-gray-900">
                            Equipment Summary
                        </h2>

                        <div className="mt-5">
                            <p className="text-sm text-gray-500">
                                Total Quantity
                            </p>

                            <p className="mt-1 text-3xl font-bold text-gray-900">
                                {item.quantity}
                            </p>
                        </div>

                        <div className="mt-5 border-t border-gray-100 pt-4">
                            <p className="text-sm text-gray-500">
                                Current Status
                            </p>

                            <div className="mt-2">
                                <EquipmentStatusBadge status={item.status} />
                            </div>
                        </div>

                        <div className="mt-5 border-t border-gray-100 pt-4">
                            <p className="text-sm text-gray-500">
                                Total Purchase Value
                            </p>

                            <p className="mt-1 text-xl font-semibold text-emerald-600">
                                {formatCurrency(item.purchaseCost * item.quantity)}
                            </p>

                            <p className="mt-1 text-xs text-gray-400">
                                Purchase cost per unit × quantity
                            </p>
                        </div>
                    </div>

                    <div className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
                        <h2 className="font-semibold text-gray-900">
                            Additional Notes
                        </h2>

                        <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-gray-600">
                            {item.notes || "No additional notes."}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
