export type MaintenanceType =
    | "Preventive"
    | "Corrective"
    | "Inspection";

export type MaintenancePriority =
    | "Low"
    | "Medium"
    | "High"
    | "Critical";

export type MaintenanceStatus =
    | "Pending"
    | "In Progress"
    | "Completed"
    | "Cancelled";

export interface Maintenance {
    id: string;

    equipmentId: string;
    equipmentName: string;

    maintenanceType: MaintenanceType;
    priority: MaintenancePriority;
    status: MaintenanceStatus;

    scheduledDate: string;
    completedDate?: string;

    assignedTechnician: string;

    cost: number;

    description: string;
    notes: string;

    createdAt: string;
}

export type MaintenanceFormData = Omit<
    Maintenance,
    "id" | "createdAt"
>;