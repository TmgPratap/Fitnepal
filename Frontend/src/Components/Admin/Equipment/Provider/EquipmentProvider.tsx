
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

import type {
    Equipment,
    EquipmentFormData,
} from "../equipmentTypes";

import {
    getEquipmentList,
    createEquipment,
    updateEquipment as updateEquipmentRequest,
    deleteEquipment as deleteEquipmentRequest,
} from "../Services/equipmentApi";

interface EquipmentContextType {
    equipment: Equipment[];
    isLoading: boolean;
    error: string | null;

    addEquipment: (data: EquipmentFormData) => Promise<void>;
    updateEquipment: (item: Equipment) => Promise<void>;
    deleteEquipment: (id: string) => Promise<void>;

    getEquipment: (id: string) => Equipment | undefined;
    refreshEquipment: () => Promise<void>;
}

const EquipmentContext =
    createContext<EquipmentContextType | null>(null);

export function EquipmentProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [equipment, setEquipment] = useState<Equipment[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const refreshEquipment = useCallback(async () => {
        try {
            setIsLoading(true);
            setError(null);

            const data = await getEquipmentList();

            setEquipment(data);
        } catch (err) {
            console.error("Failed to fetch equipment:", err);

            setError("Failed to load equipment. Please try again.");
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        void refreshEquipment();
    }, [refreshEquipment]);

    const addEquipment = useCallback(
        async (data: EquipmentFormData) => {
            const newEquipment = await createEquipment(data);

            setEquipment((previous) =>
                [...previous, newEquipment].sort((a, b) =>
                    a.name.localeCompare(b.name)
                )
            );
        },
        []
    );

    const updateEquipment = useCallback(
        async (updated: Equipment) => {
            const savedEquipment = await updateEquipmentRequest(
                updated.id,
                updated
            );

            setEquipment((previous) =>
                previous.map((item) =>
                    item.id === savedEquipment.id
                        ? savedEquipment
                        : item
                )
            );
        },
        []
    );

    const deleteEquipment = useCallback(
        async (id: string) => {
            await deleteEquipmentRequest(id);

            setEquipment((previous) =>
                previous.filter((item) => item.id !== id)
            );
        },
        []
    );

    const getEquipment = useCallback(
        (id: string) =>
            equipment.find((item) => item.id === id),
        [equipment]
    );

    return (
        <EquipmentContext.Provider
            value={{
                equipment,
                isLoading,
                error,
                addEquipment,
                updateEquipment,
                deleteEquipment,
                getEquipment,
                refreshEquipment,
            }}
        >
            {children}
        </EquipmentContext.Provider>
    );
}

export function useEquipment() {
    const context = useContext(EquipmentContext);

    if (!context) {
        throw new Error(
            "useEquipment must be used inside EquipmentProvider"
        );
    }

    return context;
}
