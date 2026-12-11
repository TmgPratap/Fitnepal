
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

import type {
    Maintenance,
    MaintenanceFormData,
} from "../maintenanceTypes";

import {
    createMaintenance as createMaintenanceRequest,
    deleteMaintenance as deleteMaintenanceRequest,
    getMaintenanceList,
    updateMaintenance as updateMaintenanceRequest,
} from "../Services/maintenanceApi";

interface MaintenanceContextType {
    maintenance: Maintenance[];
    isLoading: boolean;
    error: string | null;

    addMaintenance: (data: MaintenanceFormData) => Promise<void>;
    updateMaintenance: (
        id: string,
        data: MaintenanceFormData
    ) => Promise<void>;
    deleteMaintenance: (id: string) => Promise<void>;

    getMaintenance: (id: string) => Maintenance | undefined;
    refreshMaintenance: () => Promise<void>;
}

const MaintenanceContext = createContext<
    MaintenanceContextType | undefined
>(undefined);

export function MaintenanceProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [maintenance, setMaintenance] = useState<Maintenance[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const refreshMaintenance = useCallback(async () => {
        setIsLoading(true);
        setError(null);

        try {
            const data = await getMaintenanceList();
            setMaintenance(data);
        } catch (err) {
            console.error("Failed to fetch maintenance:", err);
            setError("Failed to load maintenance records. Please try again.");
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        void refreshMaintenance();
    }, [refreshMaintenance]);

    const addMaintenance = async (data: MaintenanceFormData) => {
        const newMaintenance = await createMaintenanceRequest(data);

        setMaintenance((prev) =>
            [...prev, newMaintenance].sort((a, b) =>
                b.scheduledDate.localeCompare(a.scheduledDate)
            )
        );
    };

    const updateMaintenance = async (
        id: string,
        data: MaintenanceFormData
    ) => {
        const updatedMaintenance = await updateMaintenanceRequest(id, data);

        setMaintenance((prev) =>
            prev.map((item) =>
                item.id === id ? updatedMaintenance : item
            )
        );
    };

    const deleteMaintenance = async (id: string) => {
        await deleteMaintenanceRequest(id);

        setMaintenance((prev) =>
            prev.filter((item) => item.id !== id)
        );
    };

    const getMaintenance = useCallback(
        (id: string) => maintenance.find((item) => item.id === id),
        [maintenance]
    );

    return (
        <MaintenanceContext.Provider
            value={{
                maintenance,
                isLoading,
                error,
                addMaintenance,
                updateMaintenance,
                deleteMaintenance,
                getMaintenance,
                refreshMaintenance,
            }}
        >
            {children}
        </MaintenanceContext.Provider>
    );
}

export function useMaintenance() {
    const context = useContext(MaintenanceContext);

    if (!context) {
        throw new Error(
            "useMaintenance must be used within a MaintenanceProvider"
        );
    }

    return context;
}
