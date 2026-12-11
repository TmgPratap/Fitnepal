
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

import {
    createExercise,
    deleteExercise as deleteExerciseRequest,
    getExerciseList,
    updateExercise as updateExerciseRequest,
    type ExerciseFormData,
} from "../Services/exerciseApi";

import type { Exercise } from "../exerciseTypes";

interface ExercisesContextValue {
    exercises: Exercise[];
    isLoading: boolean;
    error: string | null;

    addExercise: (
        exercise: ExerciseFormData
    ) => Promise<Exercise>;

    updateExercise: (
        exercise: Exercise
    ) => Promise<Exercise>;

    deleteExercise: (id: string) => Promise<void>;

    getExercise: (id: string) => Exercise | undefined;

    refreshExercises: () => Promise<void>;
}

const ExercisesContext =
    createContext<ExercisesContextValue | undefined>(undefined);

function getErrorMessage(error: unknown): string {
    if (
        typeof error === "object" &&
        error !== null &&
        "response" in error
    ) {
        const response = (
            error as {
                response?: {
                    data?: {
                        detail?: string;
                        message?: string;
                    };
                };
            }
        ).response;

        return (
            response?.data?.detail ||
            response?.data?.message ||
            "Something went wrong. Please try again."
        );
    }

    if (error instanceof Error) {
        return error.message;
    }

    return "Something went wrong. Please try again.";
}

export function ExercisesProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [exercises, setExercises] = useState<Exercise[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const refreshExercises = useCallback(async () => {
        setIsLoading(true);
        setError(null);

        try {
            const data = await getExerciseList();
            setExercises(data);
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        void refreshExercises();
    }, [refreshExercises]);

    const addExercise = useCallback(
        async (exercise: ExerciseFormData) => {
            try {
                setError(null);

                const createdExercise =
                    await createExercise(exercise);

                setExercises((current) => [
                    createdExercise,
                    ...current,
                ]);

                return createdExercise;
            } catch (err) {
                setError(getErrorMessage(err));
                throw err;
            }
        },
        []
    );

    const updateExercise = useCallback(
        async (exercise: Exercise) => {
            try {
                setError(null);

                const { id, createdAt, ...formData } = exercise;

                const updatedExercise =
                    await updateExerciseRequest(id, formData);

                setExercises((current) =>
                    current.map((item) =>
                        item.id === id ? updatedExercise : item
                    )
                );

                return updatedExercise;
            } catch (err) {
                setError(getErrorMessage(err));
                throw err;
            }
        },
        []
    );

    const deleteExercise = useCallback(
        async (id: string) => {
            try {
                setError(null);

                await deleteExerciseRequest(id);

                setExercises((current) =>
                    current.filter((exercise) => exercise.id !== id)
                );
            } catch (err) {
                setError(getErrorMessage(err));
                throw err;
            }
        },
        []
    );

    const getExercise = useCallback(
        (id: string) =>
            exercises.find((exercise) => exercise.id === id),
        [exercises]
    );

    return (
        <ExercisesContext.Provider
            value={{
                exercises,
                isLoading,
                error,
                addExercise,
                updateExercise,
                deleteExercise,
                getExercise,
                refreshExercises,
            }}
        >
            {children}
        </ExercisesContext.Provider>
    );
}

export function useExercises() {
    const context = useContext(ExercisesContext);

    if (!context) {
        throw new Error(
            "useExercises must be used within an ExercisesProvider"
        );
    }

    return context;
}
