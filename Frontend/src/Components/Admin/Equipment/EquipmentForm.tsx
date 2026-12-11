import { useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, Package } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

import { useEquipment } from "./Provider/EquipmentProvider";
import { useToast } from "../../UI";

import type {
    EquipmentCategory,
    EquipmentCondition,
    EquipmentFormData,
    EquipmentStatus,
} from "./equipmentTypes";

const getToday = () => {
    const date = new Date();
    return [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0"),
    ].join("-");
};

const emptyForm: EquipmentFormData = {
    name: "",
    category: "Strength",
    brand: "",
    model: "",
    quantity: 1,
    purchaseDate: getToday(),
    purchaseCost: 0,
    status: "Available",
    condition: "Good",
    location: "",
    lastMaintenance: "",
    nextMaintenance: "",
    notes: "",
};

const inputClass =
    "mt-1.5 h-10 w-full rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-800 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10";

const labelClass = "text-sm font-medium text-gray-700";

export default function EquipmentForm() {
    const navigate = useNavigate();
    const { equipmentId } = useParams();

    const {
        addEquipment,
        updateEquipment,
        getEquipment,
        isLoading,
        error,
        refreshEquipment,
    } = useEquipment();

    const { showToast } = useToast();

    const isEditing = Boolean(equipmentId);

    const [form, setForm] =
        useState<EquipmentFormData>(emptyForm);

    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        if (!equipmentId) {
            setForm(emptyForm);
            return;
        }

        // Wait until the backend request finishes.
        if (isLoading) return;

        const existing = getEquipment(equipmentId);

        if (existing) {
            setForm({
                name: existing.name,
                category: existing.category,
                brand: existing.brand,
                model: existing.model,
                quantity: existing.quantity,
                purchaseDate: existing.purchaseDate,
                purchaseCost: existing.purchaseCost,
                status: existing.status,
                condition: existing.condition,
                location: existing.location,
                lastMaintenance: existing.lastMaintenance,
                nextMaintenance: existing.nextMaintenance,
                notes: existing.notes,
            });
        }
    }, [equipmentId, isLoading, getEquipment]);

    const updateField = <K extends keyof EquipmentFormData>(
        field: K,
        value: EquipmentFormData[K]
    ) => {
        setForm((previous) => ({
            ...previous,
            [field]: value,
        }));

        setErrors((previous) => ({
            ...previous,
            [field]: "",
        }));
    };

    const validate = () => {
        const newErrors: Record<string, string> = {};

        if (!form.name.trim()) {
            newErrors.name = "Equipment name is required.";
        }

        if (!form.brand.trim()) {
            newErrors.brand = "Brand is required.";
        }

        if (!form.location.trim()) {
            newErrors.location = "Location is required.";
        }

        if (form.quantity < 1 || !Number.isInteger(form.quantity)) {
            newErrors.quantity = "Quantity must be a whole number greater than zero.";
        }

        if (form.purchaseCost < 0) {
            newErrors.purchaseCost = "Purchase cost cannot be negative.";
        }

        if (!form.purchaseDate) {
            newErrors.purchaseDate = "Purchase date is required.";
        }

        if (
            form.lastMaintenance &&
            form.nextMaintenance &&
            form.nextMaintenance < form.lastMaintenance
        ) {
            newErrors.nextMaintenance =
                "Next maintenance cannot be before the last maintenance date.";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };


    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!validate()) return;

        setIsSaving(true);

        try {
            if (isEditing && equipmentId) {
                const existing = getEquipment(equipmentId);

                if (!existing) {
                    showToast({
                        title: "Equipment not found",
                        message: "The equipment record could not be found.",
                        variant: "error",
                    });
                    return;
                }

                await updateEquipment({
                    ...form,
                    id: equipmentId,
                    createdAt: existing.createdAt,
                });

                showToast({
                    title: "Equipment updated",
                    message: `${form.name} has been updated successfully.`,
                    variant: "success",
                });
            } else {
                await addEquipment(form);

                showToast({
                    title: "Equipment added",
                    message: `${form.name} has been added successfully.`,
                    variant: "success",
                });
            }

            navigate("/admin/equipment");
        } catch (error) {
            console.error("Failed to save equipment:", error);

            showToast({
                title: "Save failed",
                message: "Unable to save equipment. Please try again.",
                variant: "error",
            });
        } finally {
            setIsSaving(false);
        }
    };


    const errorMessage = (field: string) =>
        errors[field] ? (
            <p className="mt-1 text-xs text-red-600">{errors[field]}</p>
        ) : null;


    if (isEditing && isLoading) {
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

    if (isEditing && error) {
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

    if (isEditing && !getEquipment(equipmentId!)) {
        return (
            <div className="flex min-h-75 flex-col items-center justify-center gap-3">
                <p className="text-gray-600">
                    Equipment record not found.
                </p>

                <button
                    type="button"
                    onClick={() => navigate("/admin/equipment")}
                    className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
                >
                    Back to Equipment
                </button>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-4xl space-y-6">
            <div>
                <button
                    type="button"
                    onClick={() => navigate("/admin/equipment")}
                    className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900"
                >
                    <ArrowLeft size={17} />
                    Back to Equipment
                </button>

                <h1 className="text-2xl font-bold text-gray-900">
                    {isEditing ? "Edit Equipment" : "Add Equipment"}
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    {isEditing
                        ? "Update equipment information and maintenance details."
                        : "Register a new piece of equipment in your gym inventory."}
                </p>
            </div>

            <form
                onSubmit={handleSubmit}
                className="overflow-hidden rounded-xl border border-gray-200 bg-white"
            >
                <div className="border-b border-gray-100 p-5 sm:p-6">
                    <div className="flex items-center gap-2">
                        <Package size={19} className="text-emerald-600" />
                        <h2 className="font-semibold text-gray-900">
                            Basic Information
                        </h2>
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div className="sm:col-span-2">
                            <label className={labelClass}>
                                Equipment Name *
                            </label>
                            <input
                                value={form.name}
                                onChange={(e) =>
                                    updateField("name", e.target.value)
                                }
                                placeholder="e.g. Commercial Treadmill"
                                className={inputClass}
                            />
                            {errorMessage("name")}
                        </div>

                        <div>
                            <label className={labelClass}>Category *</label>
                            <select
                                value={form.category}
                                onChange={(e) =>
                                    updateField(
                                        "category",
                                        e.target.value as EquipmentCategory
                                    )
                                }
                                className={inputClass}
                            >
                                <option value="Cardio">Cardio</option>
                                <option value="Strength">Strength</option>
                                <option value="Free Weights">Free Weights</option>
                                <option value="Functional Training">
                                    Functional Training
                                </option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <div>
                            <label className={labelClass}>Brand *</label>
                            <input
                                value={form.brand}
                                onChange={(e) =>
                                    updateField("brand", e.target.value)
                                }
                                placeholder="Enter brand"
                                className={inputClass}
                            />
                            {errorMessage("brand")}
                        </div>

                        <div>
                            <label className={labelClass}>Model</label>
                            <input
                                value={form.model}
                                onChange={(e) =>
                                    updateField("model", e.target.value)
                                }
                                placeholder="Enter model"
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label className={labelClass}>Location *</label>
                            <input
                                value={form.location}
                                onChange={(e) =>
                                    updateField("location", e.target.value)
                                }
                                placeholder="e.g. Cardio Zone"
                                className={inputClass}
                            />
                            {errorMessage("location")}
                        </div>

                        <div>
                            <label className={labelClass}>Quantity *</label>
                            <input
                                type="number"
                                min={1}
                                step={1}
                                value={form.quantity}
                                onChange={(e) =>
                                    updateField("quantity", Number(e.target.value))
                                }
                                className={inputClass}
                            />
                            {errorMessage("quantity")}
                        </div>
                    </div>
                </div>

                <div className="border-b border-gray-100 p-5 sm:p-6">
                    <h2 className="font-semibold text-gray-900">
                        Purchase Information
                    </h2>

                    <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                            <label className={labelClass}>
                                Purchase Date *
                            </label>
                            <input
                                type="date"
                                value={form.purchaseDate}
                                onChange={(e) =>
                                    updateField("purchaseDate", e.target.value)
                                }
                                className={inputClass}
                            />
                            {errorMessage("purchaseDate")}
                        </div>

                        <div>
                            <label className={labelClass}>
                                Purchase Cost (NPR) *
                            </label>
                            <input
                                type="number"
                                min={0}
                                value={form.purchaseCost}
                                onChange={(e) =>
                                    updateField(
                                        "purchaseCost",
                                        Number(e.target.value)
                                    )
                                }
                                className={inputClass}
                            />
                            {errorMessage("purchaseCost")}
                        </div>
                    </div>
                </div>

                <div className="border-b border-gray-100 p-5 sm:p-6">
                    <h2 className="font-semibold text-gray-900">
                        Equipment Condition
                    </h2>

                    <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                            <label className={labelClass}>Status</label>
                            <select
                                value={form.status}
                                onChange={(e) =>
                                    updateField(
                                        "status",
                                        e.target.value as EquipmentStatus
                                    )
                                }
                                className={inputClass}
                            >
                                <option value="Available">Available</option>
                                <option value="In Use">In Use</option>
                                <option value="Under Maintenance">
                                    Under Maintenance
                                </option>
                                <option value="Retired">Retired</option>
                            </select>
                        </div>

                        <div>
                            <label className={labelClass}>Condition</label>
                            <select
                                value={form.condition}
                                onChange={(e) =>
                                    updateField(
                                        "condition",
                                        e.target.value as EquipmentCondition
                                    )
                                }
                                className={inputClass}
                            >
                                <option value="Excellent">Excellent</option>
                                <option value="Good">Good</option>
                                <option value="Fair">Fair</option>
                                <option value="Poor">Poor</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="border-b border-gray-100 p-5 sm:p-6">
                    <h2 className="font-semibold text-gray-900">
                        Maintenance Schedule
                    </h2>

                    <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                            <label className={labelClass}>
                                Last Maintenance
                            </label>
                            <input
                                type="date"
                                value={form.lastMaintenance}
                                onChange={(e) =>
                                    updateField(
                                        "lastMaintenance",
                                        e.target.value
                                    )
                                }
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label className={labelClass}>
                                Next Maintenance
                            </label>
                            <input
                                type="date"
                                value={form.nextMaintenance}
                                onChange={(e) =>
                                    updateField(
                                        "nextMaintenance",
                                        e.target.value
                                    )
                                }
                                className={inputClass}
                            />
                            {errorMessage("nextMaintenance")}
                        </div>
                    </div>
                </div>

                <div className="p-5 sm:p-6">
                    <label className={labelClass}>Additional Notes</label>
                    <textarea
                        rows={4}
                        value={form.notes}
                        onChange={(e) =>
                            updateField("notes", e.target.value)
                        }
                        placeholder="Add maintenance notes or other information..."
                        className="mt-1.5 w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10"
                    />
                </div>

                <div className="flex flex-col-reverse gap-3 border-t border-gray-100 bg-gray-50/70 px-5 py-4 sm:flex-row sm:justify-end sm:px-6">
                    <button
                        type="button"
                        onClick={() => navigate("/admin/equipment")}
                        className="h-10 rounded-lg border border-gray-200 bg-white px-5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        disabled={isSaving}
                        className="h-10 rounded-lg bg-emerald-600 px-5 text-sm font-medium text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {isSaving
                            ? "Saving..."
                            : isEditing
                                ? "Save Changes"
                                : "Add Equipment"}
                    </button>
                </div>
            </form>
        </div>
    );
}