
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

import {
    createWorkoutPlan,
    deleteWorkoutPlan,
    getWorkoutPlanList,
    updateWorkoutPlan,
} from "../Services/workoutPlanApi";

import { getApiErrorMessage } from "../../../../Services/api/getApiErrorMessage";

import type {
    WorkoutPlan,
    WorkoutPlanFormData,
} from "../workoutPlanTypes";

// --------------------------------------------------
// Context Type
// --------------------------------------------------

interface WorkoutPlansContextType {
    plans: WorkoutPlan[];
    isLoading: boolean;
    error: string | null;

    addPlan: (
        data: WorkoutPlanFormData
    ) => Promise<WorkoutPlan>;

    updatePlan: (
        id: string,
        data: WorkoutPlanFormData
    ) => Promise<WorkoutPlan>;

    deletePlan: (id: string) => Promise<void>;

    getPlan: (id: string) => WorkoutPlan | undefined;

    refreshPlans: () => Promise<void>;
}

// --------------------------------------------------
// Context
// --------------------------------------------------

const WorkoutPlansContext =
    createContext<WorkoutPlansContextType | null>(null);

// --------------------------------------------------
// Provider
// --------------------------------------------------

export function WorkoutPlansProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [plans, setPlans] = useState<WorkoutPlan[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // ----------------------------------------------
    // Fetch workout plans
    // ----------------------------------------------

    const refreshPlans = useCallback(async () => {
        setIsLoading(true);
        setError(null);

        try {
            const data = await getWorkoutPlanList();
            setPlans(data);
        } catch (err) {
            const message = getApiErrorMessage(err);
            setError(message);
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        let isMounted = true;

        async function loadPlans() {
            try {
                const data = await getWorkoutPlanList();

                if (isMounted) {
                    setPlans(data);
                    setError(null);
                }
            } catch (err) {
                if (isMounted) {
                    setError(getApiErrorMessage(err));
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        }

        loadPlans();

        return () => {
            isMounted = false;
        };
    }, []);

    // ----------------------------------------------
    // Add workout plan
    // ----------------------------------------------

    const addPlan = useCallback(
        async (data: WorkoutPlanFormData) => {
            try {
                const newPlan = await createWorkoutPlan(data);

                setPlans((current) => [
                    newPlan,
                    ...current,
                ]);

                return newPlan;
            } catch (err) {
                throw new Error(getApiErrorMessage(err));
            }
        },
        []
    );

    // ----------------------------------------------
    // Update workout plan
    // ----------------------------------------------

    const updatePlan = useCallback(
        async (
            id: string,
            data: WorkoutPlanFormData
        ) => {
            try {
                const updatedPlan = await updateWorkoutPlan(
                    id,
                    data
                );

                setPlans((current) =>
                    current.map((plan) =>
                        plan.id === id ? updatedPlan : plan
                    )
                );

                return updatedPlan;
            } catch (err) {
                throw new Error(getApiErrorMessage(err));
            }
        },
        []
    );

    // ----------------------------------------------
    // Delete workout plan
    // ----------------------------------------------

    const deletePlan = useCallback(
        async (id: string) => {
            try {
                await deleteWorkoutPlan(id);

                setPlans((current) =>
                    current.filter((plan) => plan.id !== id)
                );
            } catch (err) {
                throw new Error(getApiErrorMessage(err));
            }
        },
        []
    );

    // ----------------------------------------------
    // Get workout plan
    // ----------------------------------------------

    const getPlan = useCallback(
        (id: string) => {
            return plans.find((plan) => plan.id === id);
        },
        [plans]
    );

    // ----------------------------------------------
    // Provider
    // ----------------------------------------------

    return (
        <WorkoutPlansContext.Provider
            value={{
                plans,
                isLoading,
                error,
                addPlan,
                updatePlan,
                deletePlan,
                getPlan,
                refreshPlans,
            }}
        >
            {children}
        </WorkoutPlansContext.Provider>
    );
}

// --------------------------------------------------
// Custom Hook
// --------------------------------------------------

export function useWorkoutPlans() {
    const context = useContext(WorkoutPlansContext);

    if (!context) {
        throw new Error(
            "useWorkoutPlans must be used within a WorkoutPlansProvider"
        );
    }

    return context;
}
