
import { apiClient } from "../../../../Services/api/apiClient";

import type {
    Maintenance,
    MaintenanceFormData,
} from "../maintenanceTypes";

interface MaintenanceApiResponse {
    id: number;
    equipment_id: number;
    equipment_name: string;
    maintenance_type: Maintenance["maintenanceType"];
    priority: Maintenance["priority"];
    status: Maintenance["status"];
    scheduled_date: string;
    completed_date: string | null;
    assigned_technician: string;
    cost: string | number;
    description: string;
    notes: string;
    created_at: string;
}

interface MaintenanceApiPayload {
    equipment_id: number;
    maintenance_type: Maintenance["maintenanceType"];
    priority: Maintenance["priority"];
    status: Maintenance["status"];
    scheduled_date: string;
    completed_date: string | null;
    assigned_technician: string;
    cost: number;
    description: string;
    notes: string;
}

function mapMaintenance(data: MaintenanceApiResponse): Maintenance {
    return {
        id: String(data.id),

        equipmentId: String(data.equipment_id),
        equipmentName: data.equipment_name,

        maintenanceType: data.maintenance_type,
        priority: data.priority,
        status: data.status,

        scheduledDate: data.scheduled_date,
        completedDate: data.completed_date ?? undefined,

        assignedTechnician: data.assigned_technician,

        cost: Number(data.cost),

        description: data.description,
        notes: data.notes,

        createdAt: data.created_at.split("T")[0],
    };
}

function mapPayload(data: MaintenanceFormData): MaintenanceApiPayload {
    return {
        equipment_id: Number(data.equipmentId),

        maintenance_type: data.maintenanceType,
        priority: data.priority,
        status: data.status,

        scheduled_date: data.scheduledDate,
        completed_date: data.completedDate || null,

        assigned_technician: data.assignedTechnician.trim(),

        cost: Number(data.cost),

        description: data.description.trim(),
        notes: data.notes.trim(),
    };
}

export async function getMaintenanceList(): Promise<Maintenance[]> {
    const response = await apiClient.get<
        MaintenanceApiResponse[] | {
            results: MaintenanceApiResponse[];
        }
    >("/maintenance/");

    const maintenanceList = Array.isArray(response.data)
        ? response.data
        : response.data.results;

    return maintenanceList.map(mapMaintenance);
}

export async function createMaintenance(
    data: MaintenanceFormData
): Promise<Maintenance> {
    const response = await apiClient.post<MaintenanceApiResponse>(
        "/maintenance/",
        mapPayload(data)
    );

    return mapMaintenance(response.data);
}

export async function updateMaintenance(
    id: string,
    data: MaintenanceFormData
): Promise<Maintenance> {
    const response = await apiClient.patch<MaintenanceApiResponse>(
        `/maintenance/${id}/`,
        mapPayload(data)
    );

    return mapMaintenance(response.data);
}

export async function deleteMaintenance(id: string): Promise<void> {
    await apiClient.delete(`/maintenance/${id}/`);
}
