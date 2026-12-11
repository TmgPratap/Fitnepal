import {
    createContext,
    useContext,
    useState,
    type ReactNode,
} from "react";

import { initialInventory } from "../inventoryData";
import type {
    InventoryFormData,
    InventoryItem,
} from "../inventoryTypes";

interface InventoryContextValue {
    inventory: InventoryItem[];
    addInventoryItem: (data: InventoryFormData) => void;
    updateInventoryItem: (
        id: string,
        data: InventoryFormData
    ) => void;
    deleteInventoryItem: (id: string) => void;
    getInventoryItem: (id: string) => InventoryItem | undefined;
}

const InventoryContext = createContext<
    InventoryContextValue | undefined
>(undefined);

export function InventoryProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [inventory, setInventory] =
        useState<InventoryItem[]>(initialInventory);

    const addInventoryItem = (data: InventoryFormData) => {
        const newItem: InventoryItem = {
            ...data,
            id: `INV${String(inventory.length + 1).padStart(3, "0")}`,
            createdAt: new Date().toISOString().split("T")[0],
        };

        setInventory((current) => [...current, newItem]);
    };

    const updateInventoryItem = (
        id: string,
        data: InventoryFormData
    ) => {
        setInventory((current) =>
            current.map((item) =>
                item.id === id ? { ...item, ...data } : item
            )
        );
    };

    const deleteInventoryItem = (id: string) => {
        setInventory((current) =>
            current.filter((item) => item.id !== id)
        );
    };

    const getInventoryItem = (id: string) => {
        return inventory.find((item) => item.id === id);
    };

    return (
        <InventoryContext.Provider
            value={{
                inventory,
                addInventoryItem,
                updateInventoryItem,
                deleteInventoryItem,
                getInventoryItem,
            }}
        >
            {children}
        </InventoryContext.Provider>
    );
}

export function useInventory() {
    const context = useContext(InventoryContext);

    if (!context) {
        throw new Error(
            "useInventory must be used within InventoryProvider"
        );
    }

    return context;
}