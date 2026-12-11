
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

import {
    createDailyWorkoutAssignment,
    deleteDailyWorkoutAssignment,
    getDailyWorkoutAssignments,
    updateDailyWorkoutAssignment,
} from "../../../../Services/api/dailyWorkoutAssignmentApi";

import { getApiErrorMessage } from "../../../../Services/api/getApiErrorMessage";

import type {
    DailyWorkoutAssignment,
    DailyWorkoutAssignmentFormData,
    DailyWorkoutAssignmentUpdateData,
} from "../../../../Services/api/dailyWorkoutAssignmentApi";

// --------------------------------------------------
// Context Type
// --------------------------------------------------

interface DailyWorkoutAssignmentsContextType {
    assignments: DailyWorkoutAssignment[];
    isLoading: boolean;
    error: string | null;

    addAssignment: (
        data: DailyWorkoutAssignmentFormData
    ) => Promise<DailyWorkoutAssignment>;

    updateAssignment: (
        id: string,
        data: DailyWorkoutAssignmentUpdateData
    ) => Promise<DailyWorkoutAssignment>;

    deleteAssignment: (id: string) => Promise<void>;

    getAssignment: (
        id: string
    ) => DailyWorkoutAssignment | undefined;

    refreshAssignments: () => Promise<void>;
}

// --------------------------------------------------
// Context
// --------------------------------------------------

const DailyWorkoutAssignmentsContext =
    createContext<DailyWorkoutAssignmentsContextType | null>(null);

// --------------------------------------------------
// Provider
// --------------------------------------------------

export function DailyWorkoutAssignmentsProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [assignments, setAssignments] = useState<
        DailyWorkoutAssignment[]
    >([]);

    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // ----------------------------------------------
    // Fetch assignments
    // ----------------------------------------------

    const refreshAssignments = useCallback(async () => {
        setIsLoading(true);
        setError(null);

        try {
            const data = await getDailyWorkoutAssignments();
            setAssignments(data);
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

        async function loadAssignments() {
            try {
                const data = await getDailyWorkoutAssignments();

                if (isMounted) {
                    setAssignments(data);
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

        loadAssignments();

        return () => {
            isMounted = false;
        };
    }, []);

    // ----------------------------------------------
    // Add assignment
    // ----------------------------------------------

    const addAssignment = useCallback(
        async (data: DailyWorkoutAssignmentFormData) => {
            try {
                const newAssignment =
                    await createDailyWorkoutAssignment(data);

                setAssignments((current) => [
                    newAssignment,
                    ...current,
                ]);

                return newAssignment;
            } catch (err) {
                throw new Error(getApiErrorMessage(err));
            }
        },
        []
    );

    // ----------------------------------------------
    // Update assignment
    // ----------------------------------------------

    const updateAssignment = useCallback(
        async (
            id: string,
            data: DailyWorkoutAssignmentUpdateData
        ) => {
            try {
                const updatedAssignment =
                    await updateDailyWorkoutAssignment(id, data);

                setAssignments((current) =>
                    current.map((assignment) =>
                        assignment.id === id
                            ? updatedAssignment
                            : assignment
                    )
                );

                return updatedAssignment;
            } catch (err) {
                throw new Error(getApiErrorMessage(err));
            }
        },
        []
    );

    // ----------------------------------------------
    // Delete assignment
    // ----------------------------------------------

    const deleteAssignment = useCallback(
        async (id: string) => {
            try {
                await deleteDailyWorkoutAssignment(id);

                setAssignments((current) =>
                    current.filter(
                        (assignment) => assignment.id !== id
                    )
                );
            } catch (err) {
                throw new Error(getApiErrorMessage(err));
            }
        },
        []
    );

    // ----------------------------------------------
    // Get assignment
    // ----------------------------------------------

    const getAssignment = useCallback(
        (id: string) => {
            return assignments.find(
                (assignment) => assignment.id === id
            );
        },
        [assignments]
    );

    // ----------------------------------------------
    // Provider
    // ----------------------------------------------

    return (
        <DailyWorkoutAssignmentsContext.Provider
            value={{
                assignments,
                isLoading,
                error,
                addAssignment,
                updateAssignment,
                deleteAssignment,
                getAssignment,
                refreshAssignments,
            }}
        >
            {children}
        </DailyWorkoutAssignmentsContext.Provider>
    );
}

// --------------------------------------------------
// Custom Hook
// --------------------------------------------------

export function useDailyWorkoutAssignments() {
    const context = useContext(DailyWorkoutAssignmentsContext);

    if (!context) {
        throw new Error(
            "useDailyWorkoutAssignments must be used within a DailyWorkoutAssignmentsProvider"
        );
    }

    return context;
}
