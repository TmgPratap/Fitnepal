export type InventoryCategory =
    | "Supplements"
    | "Cleaning Supplies"
    | "Gym Accessories"
    | "First Aid"
    | "Towels & Linens"
    | "Beverages"
    | "Other";

export type InventoryStatus =
    | "In Stock"
    | "Low Stock"
    | "Out of Stock"
    | "Expired";

export type InventoryUnit =
    | "Piece"
    | "Box"
    | "Bottle"
    | "Pack"
    | "Kg"
    | "Liter";

export interface InventoryItem {
    id: string;
    name: string;
    category: InventoryCategory;
    sku: string;
    quantity: number;
    minimumStock: number;
    unit: InventoryUnit;
    unitCost: number;
    supplier: string;
    purchaseDate: string;
    expiryDate?: string;
    location: string;
    status: InventoryStatus;
    notes: string;
    createdAt: string;
}

export type InventoryFormData = Omit<InventoryItem, "id" | "createdAt">;