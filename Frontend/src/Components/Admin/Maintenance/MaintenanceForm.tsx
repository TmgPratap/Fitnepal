
import { ArrowLeft, Save } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import {
    useNavigate,
    useParams,
} from "react-router-dom";

import {
    Button,
    Card,
    Input,
    Select,
    Textarea,
} from "../../UI";

import { useToast } from "../../UI";

import { useMaintenance } from "./Provider/MaintenanceProvider";
import { useEquipment } from "../Equipment/Provider/EquipmentProvider";

import type {
    MaintenanceFormData,
} from "./maintenanceTypes";

const technicians = [
    "Rajesh Shrestha",
    "Bikash Karki",
    "Suman Thapa",
];

const emptyForm: MaintenanceFormData = {
    equipmentId: "",
    equipmentName: "",
    maintenanceType: "Preventive",
    priority: "Medium",
    status: "Pending",
    scheduledDate: "",
    completedDate: "",
    assignedTechnician: "",
    cost: 0,
    description: "",
    notes: "",
};

export default function MaintenanceForm() {
    const navigate = useNavigate();
    const { maintenanceId } = useParams();

    const isEdit = Boolean(maintenanceId);

    const {
        addMaintenance,
        updateMaintenance,
        getMaintenance,
        isLoading: isMaintenanceLoading,
        error: maintenanceError,
    } = useMaintenance();

    const {
        equipment,
        isLoading: isEquipmentLoading,
        error: equipmentError,
        refreshEquipment,
    } = useEquipment();

    const { showToast } = useToast();

    const [form, setForm] =
        useState<MaintenanceFormData>(emptyForm);

    const [error, setError] = useState("");
    const [isSaving, setIsSaving] = useState(false);

    const existingRecord = maintenanceId
        ? getMaintenance(maintenanceId)
        : undefined;

    useEffect(() => {
        if (!maintenanceId) {
            setForm(emptyForm);
            return;
        }

        if (isMaintenanceLoading || maintenanceError) {
            return;
        }

        if (!existingRecord) {
            navigate("/admin/maintenance", {
                replace: true,
            });
            return;
        }

        setForm({
            equipmentId: existingRecord.equipmentId,
            equipmentName: existingRecord.equipmentName,
            maintenanceType: existingRecord.maintenanceType,
            priority: existingRecord.priority,
            status: existingRecord.status,
            scheduledDate: existingRecord.scheduledDate,
            completedDate: existingRecord.completedDate ?? "",
            assignedTechnician: existingRecord.assignedTechnician,
            cost: existingRecord.cost,
            description: existingRecord.description,
            notes: existingRecord.notes,
        });
    }, [
        maintenanceId,
        existingRecord,
        isMaintenanceLoading,
        maintenanceError,
        navigate,
    ]);

    const updateField = <
        K extends keyof MaintenanceFormData
    >(
        field: K,
        value: MaintenanceFormData[K]
    ) => {
        setForm((current) => ({
            ...current,
            [field]: value,
        }));
    };

    const handleEquipmentChange = (equipmentId: string) => {
        const selectedEquipment = equipment.find(
            (item) => item.id === equipmentId
        );

        setForm((current) => ({
            ...current,
            equipmentId,
            equipmentName: selectedEquipment?.name ?? "",
        }));
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (isSaving) return;

        if (
            !form.equipmentId ||
            !form.scheduledDate ||
            !form.assignedTechnician.trim() ||
            !form.description.trim()
        ) {
            setError("Please fill in all required fields.");
            return;
        }

        if (!equipment.some((item) => item.id === form.equipmentId)) {
            setError("Please select a valid equipment item.");
            return;
        }

        if (form.cost < 0) {
            setError("Cost cannot be negative.");
            return;
        }

        if (
            form.status === "Completed" &&
            !form.completedDate
        ) {
            setError("Please provide a completion date for completed maintenance.");
            return;
        }

        if (
            form.status !== "Completed" &&
            form.completedDate
        ) {
            setError("Only completed maintenance can have a completion date.");
            return;
        }

        if (
            form.completedDate &&
            form.completedDate < form.scheduledDate
        ) {
            setError("Completion date cannot be before scheduled date.");
            return;
        }

        setError("");
        setIsSaving(true);

        try {
            const selectedEquipment = equipment.find(
                (item) => item.id === form.equipmentId
            );

            const payload: MaintenanceFormData = {
                ...form,
                equipmentName: selectedEquipment?.name ?? "",
                assignedTechnician: form.assignedTechnician.trim(),
                description: form.description.trim(),
                notes: form.notes.trim(),
            };

            if (isEdit && maintenanceId) {
                await updateMaintenance(maintenanceId, payload);

                showToast({
                    title: "Maintenance updated",
                    message: "Maintenance record has been updated successfully.",
                    variant: "success",
                });
            } else {
                await addMaintenance(payload);

                showToast({
                    title: "Maintenance created",
                    message: "Maintenance task has been created successfully.",
                    variant: "success",
                });
            }

            navigate("/admin/maintenance");
        } catch (err) {
            console.error("Failed to save maintenance:", err);

            showToast({
                title: "Save failed",
                message: "Unable to save maintenance. Please check your information and try again.",
                variant: "error",
            });
        } finally {
            setIsSaving(false);
        }
    };

    if (
        (isEdit && isMaintenanceLoading) ||
        isEquipmentLoading
    ) {
        return (
            <div className="flex min-h-100 items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-emerald-600 border-t-transparent" />
                    <p className="text-sm text-gray-500">
                        Loading maintenance information...
                    </p>
                </div>
            </div>
        );
    }

    if (isEdit && maintenanceError) {
        return (
            <div className="flex min-h-100 flex-col items-center justify-center gap-4">
                <p className="text-sm text-red-600">
                    {maintenanceError}
                </p>
                <Button onClick={() => navigate("/admin/maintenance")}>
                    Back to Maintenance
                </Button>
            </div>
        );
    }

    if (equipmentError) {
        return (
            <div className="flex min-h-100 flex-col items-center justify-center gap-4">
                <p className="text-sm text-red-600">
                    {equipmentError}
                </p>
                <Button onClick={() => void refreshEquipment()}>
                    Try Again
                </Button>
            </div>
        );
    }

    if (isEdit && !existingRecord) {
        return null;
    }

    return (
        <div className="mx-auto max-w-5xl space-y-6">
            <div className="flex items-center gap-3">
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate("/admin/maintenance")}
                >
                    <ArrowLeft size={18} />
                </Button>

                <div>
                    <h1 className="text-2xl font-semibold text-gray-900">
                        {isEdit ? "Edit Maintenance" : "Add Maintenance"}
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        {isEdit
                            ? "Update maintenance task information."
                            : "Create a new equipment maintenance task."}
                    </p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <Card className="p-6">
                    <h2 className="text-base font-semibold text-gray-900">
                        Equipment & Maintenance
                    </h2>

                    <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
                        <Select
                            label="Equipment"
                            options={[
                                { value: "", label: "Select equipment" },
                                ...equipment.map((item) => ({
                                    value: item.id,
                                    label: `${item.name} (${item.id})`,
                                })),
                            ]}
                            value={form.equipmentId}
                            onChange={(event) =>
                                handleEquipmentChange(event.target.value)
                            }
                            required
                        />

                        <Select
                            label="Maintenance Type"
                            options={[
                                { value: "Preventive", label: "Preventive" },
                                { value: "Corrective", label: "Corrective" },
                                { value: "Inspection", label: "Inspection" },
                            ]}
                            value={form.maintenanceType}
                            onChange={(event) =>
                                updateField(
                                    "maintenanceType",
                                    event.target.value as MaintenanceFormData["maintenanceType"]
                                )
                            }
                        />

                        <Select
                            label="Priority"
                            options={[
                                { value: "Low", label: "Low" },
                                { value: "Medium", label: "Medium" },
                                { value: "High", label: "High" },
                                { value: "Critical", label: "Critical" },
                            ]}
                            value={form.priority}
                            onChange={(event) =>
                                updateField(
                                    "priority",
                                    event.target.value as MaintenanceFormData["priority"]
                                )
                            }
                        />

                        <Select
                            label="Status"
                            options={[
                                { value: "Pending", label: "Pending" },
                                { value: "In Progress", label: "In Progress" },
                                { value: "Completed", label: "Completed" },
                                { value: "Cancelled", label: "Cancelled" },
                            ]}
                            value={form.status}
                            onChange={(event) =>
                                updateField(
                                    "status",
                                    event.target.value as MaintenanceFormData["status"]
                                )
                            }
                        />
                    </div>
                </Card>

                <Card className="p-6">
                    <h2 className="text-base font-semibold text-gray-900">
                        Schedule & Assignment
                    </h2>

                    <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
                        <Input
                            label="Scheduled Date"
                            type="date"
                            value={form.scheduledDate}
                            onChange={(event) =>
                                updateField("scheduledDate", event.target.value)
                            }
                            required
                        />

                        <Input
                            label="Completed Date"
                            type="date"
                            value={form.completedDate ?? ""}
                            onChange={(event) =>
                                updateField("completedDate", event.target.value)
                            }
                        />

                        <Select
                            value={form.assignedTechnician}
                            label="Assigned Technician"
                            options={[
                                { value: "", label: "Select technician" },
                                ...technicians.map((technician) => ({
                                    value: technician,
                                    label: technician,
                                })),
                            ]}
                            onChange={(event) =>
                                updateField(
                                    "assignedTechnician",
                                    event.target.value
                                )
                            }
                            required
                        />

                        <Input
                            label="Estimated / Actual Cost"
                            type="number"
                            min="0"
                            value={form.cost}
                            onChange={(event) =>
                                updateField(
                                    "cost",
                                    Number(event.target.value)
                                )
                            }
                            placeholder="0"
                        />
                    </div>
                </Card>

                <Card className="p-6">
                    <h2 className="text-base font-semibold text-gray-900">
                        Maintenance Details
                    </h2>

                    <div className="mt-5 space-y-5">
                        <Textarea
                            label="Description"
                            value={form.description}
                            onChange={(event) =>
                                updateField("description", event.target.value)
                            }
                            placeholder="Describe the maintenance task..."
                            rows={4}
                            required
                        />

                        <Textarea
                            label="Notes"
                            value={form.notes}
                            onChange={(event) =>
                                updateField("notes", event.target.value)
                            }
                            placeholder="Add any additional notes..."
                            rows={4}
                        />
                    </div>
                </Card>

                {error && (
                    <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                        {error}
                    </p>
                )}

                <div className="flex justify-end gap-3">
                    <Button
                        type="button"
                        variant="outline"
                        disabled={isSaving}
                        onClick={() => navigate("/admin/maintenance")}
                    >
                        Cancel
                    </Button>

                    <Button type="submit" disabled={isSaving}>
                        <Save size={17} />
                        {isSaving
                            ? "Saving..."
                            : isEdit
                                ? "Update Maintenance"
                                : "Create Maintenance"}
                    </Button>
                </div>
            </form>
        </div>
    );
}
