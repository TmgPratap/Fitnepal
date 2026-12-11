
import { apiClient } from "../../../../Services/api/apiClient";

import type {
    Equipment,
    EquipmentFormData,
} from "../equipmentTypes";

// Backend response structure
interface EquipmentApiResponse {
    id: number;
    name: string;
    category: Equipment["category"];
    brand: string;
    model: string;
    quantity: number;
    condition: Equipment["condition"];
    status: Equipment["status"];
    purchase_date: string | null;
    purchase_cost: string | number | null;
    location: string;
    last_maintenance: string | null;
    next_maintenance: string | null;
    description: string;
    created_at: string;
    updated_at: string;
}

// Backend request structure
interface EquipmentApiPayload {
    name: string;
    category: Equipment["category"];
    brand: string;
    model: string;
    quantity: number;
    condition: Equipment["condition"];
    status: Equipment["status"];
    purchase_date: string | null;
    purchase_cost: number;
    location: string;
    last_maintenance: string | null;
    next_maintenance: string | null;
    description: string;
}

// Convert backend response into frontend Equipment
function mapEquipment(
    data: EquipmentApiResponse
): Equipment {
    return {
        id: String(data.id),
        name: data.name,
        category: data.category,
        brand: data.brand,
        model: data.model,
        quantity: data.quantity,
        purchaseDate: data.purchase_date ?? "",
        purchaseCost: Number(data.purchase_cost ?? 0),
        status: data.status,
        condition: data.condition,
        location: data.location,
        lastMaintenance: data.last_maintenance ?? "",
        nextMaintenance: data.next_maintenance ?? "",
        notes: data.description,
        createdAt: data.created_at.split("T")[0],
    };
}

// Convert frontend form data into backend payload
function mapPayload(
    data: EquipmentFormData
): EquipmentApiPayload {
    return {
        name: data.name.trim(),
        category: data.category,
        brand: data.brand.trim(),
        model: data.model.trim(),
        quantity: Number(data.quantity),
        condition: data.condition,
        status: data.status,
        purchase_date: data.purchaseDate || null,
        purchase_cost: Number(data.purchaseCost),
        location: data.location.trim(),
        last_maintenance: data.lastMaintenance || null,
        next_maintenance: data.nextMaintenance || null,
        description: data.notes.trim(),
    };
}

// Fetch all equipment
export async function getEquipmentList(): Promise<Equipment[]> {
    const response = await apiClient.get<
        EquipmentApiResponse[] | { results: EquipmentApiResponse[] }
    >("/equipment/");

    const equipmentList = Array.isArray(response.data)
        ? response.data
        : response.data.results;

    return equipmentList.map(mapEquipment);
}

// Create equipment
export async function createEquipment(
    data: EquipmentFormData
): Promise<Equipment> {
    const response = await apiClient.post<EquipmentApiResponse>(
        "/equipment/",
        mapPayload(data)
    );

    return mapEquipment(response.data);
}

// Update equipment
export async function updateEquipment(
    id: string,
    data: EquipmentFormData
): Promise<Equipment> {
    const response = await apiClient.patch<EquipmentApiResponse>(
        `/equipment/${id}/`,
        mapPayload(data)
    );

    return mapEquipment(response.data);
}

// Delete equipment
export async function deleteEquipment(
    id: string
): Promise<void> {
    await apiClient.delete(`/equipment/${id}/`);
}
