export type EquipmentStatus =
    | "Available"
    | "In Use"
    | "Under Maintenance"
    | "Retired";

export type EquipmentCondition =
    | "Excellent"
    | "Good"
    | "Fair"
    | "Poor";

export type EquipmentCategory =
    | "Cardio"
    | "Strength"
    | "Free Weights"
    | "Functional Training"
    | "Other";

export interface Equipment {
    id: string;
    name: string;
    category: EquipmentCategory;
    brand: string;
    model: string;
    quantity: number;
    purchaseDate: string;
    purchaseCost: number;
    status: EquipmentStatus;
    condition: EquipmentCondition;
    location: string;
    lastMaintenance: string;
    nextMaintenance: string;
    notes: string;
    createdAt: string;
}

export type EquipmentFormData = Omit<
    Equipment,
    "id" | "createdAt"
>;