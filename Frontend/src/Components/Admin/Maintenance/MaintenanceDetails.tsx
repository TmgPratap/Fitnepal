import {
    ArrowLeft,
    CalendarDays,
    DollarSign,
    Edit,
    User,
    Wrench,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

import {
    Button,
    Card,
} from "../../UI";

import MaintenancePriorityBadge from "./MaintenancePriorityBadge";
import MaintenanceStatusBadge from "./MaintenanceStatusBadge";
import MaintenanceTypeBadge from "./MaintenanceTypeBadge";

import { useMaintenance } from "./Provider/MaintenanceProvider";

export default function MaintenanceDetails() {
    const navigate = useNavigate();

    const { maintenanceId } =
        useParams();

    const {
        getMaintenance,
    } = useMaintenance();

    const record = maintenanceId
        ? getMaintenance(maintenanceId)
        : undefined;

    if (!record) {
        return (
            <div className="flex min-h-100 flex-col items-center justify-center">
                <Wrench
                    size={40}
                    className="text-gray-300"
                />

                <h1 className="mt-4 text-lg font-semibold text-gray-900">
                    Maintenance record not found
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    The requested maintenance
                    record does not exist.
                </p>

                <Button
                    className="mt-5"
                    onClick={() =>
                        navigate(
                            "/admin/maintenance"
                        )
                    }
                >
                    Back to Maintenance
                </Button>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-5xl space-y-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center gap-3">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                            navigate(
                                "/admin/maintenance"
                            )
                        }
                    >
                        <ArrowLeft size={18} />
                    </Button>

                    <div>
                        <p className="text-sm text-gray-500">
                            Maintenance
                        </p>

                        <h1 className="text-2xl font-semibold text-gray-900">
                            {record.id}
                        </h1>
                    </div>
                </div>

                <Button
                    onClick={() =>
                        navigate(
                            `/admin/maintenance/${record.id}/edit`
                        )
                    }
                >
                    <Edit size={16} />
                    Edit Maintenance
                </Button>
            </div>

            <Card className="p-6">
                <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                    <div>
                        <p className="text-sm text-gray-500">
                            Equipment
                        </p>

                        <h2 className="mt-1 text-xl font-semibold text-gray-900">
                            {record.equipmentName}
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            Equipment ID:{" "}
                            {record.equipmentId}
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <MaintenanceStatusBadge
                            status={
                                record.status
                            }
                        />

                        <MaintenancePriorityBadge
                            priority={
                                record.priority
                            }
                        />

                        <MaintenanceTypeBadge
                            type={
                                record.maintenanceType
                            }
                        />
                    </div>
                </div>
            </Card>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <Card className="p-6">
                    <div className="flex items-center gap-2">
                        <CalendarDays
                            size={19}
                            className="text-emerald-600"
                        />

                        <h2 className="font-semibold text-gray-900">
                            Schedule
                        </h2>
                    </div>

                    <div className="mt-5 space-y-4">
                        <div>
                            <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                Scheduled Date
                            </p>

                            <p className="mt-1 text-sm text-gray-900">
                                {
                                    record.scheduledDate
                                }
                            </p>
                        </div>

                        <div>
                            <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                Completed Date
                            </p>

                            <p className="mt-1 text-sm text-gray-900">
                                {record.completedDate ||
                                    "Not completed"}
                            </p>
                        </div>
                    </div>
                </Card>

                <Card className="p-6">
                    <div className="flex items-center gap-2">
                        <User
                            size={19}
                            className="text-emerald-600"
                        />

                        <h2 className="font-semibold text-gray-900">
                            Assignment
                        </h2>
                    </div>

                    <div className="mt-5">
                        <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                            Technician
                        </p>

                        <p className="mt-1 text-sm text-gray-900">
                            {
                                record.assignedTechnician
                            }
                        </p>
                    </div>
                </Card>
            </div>

            <Card className="p-6">
                <div className="flex items-center gap-2">
                    <DollarSign
                        size={19}
                        className="text-emerald-600"
                    />

                    <h2 className="font-semibold text-gray-900">
                        Cost
                    </h2>
                </div>

                <p className="mt-4 text-2xl font-semibold text-gray-900">
                    NPR{" "}
                    {record.cost.toLocaleString(
                        "en-NP"
                    )}
                </p>
            </Card>

            <Card className="p-6">
                <h2 className="font-semibold text-gray-900">
                    Maintenance Description
                </h2>

                <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-gray-600">
                    {record.description}
                </p>
            </Card>

            <Card className="p-6">
                <h2 className="font-semibold text-gray-900">
                    Notes
                </h2>

                <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-gray-600">
                    {record.notes ||
                        "No additional notes."}
                </p>
            </Card>
        </div>
    );
}