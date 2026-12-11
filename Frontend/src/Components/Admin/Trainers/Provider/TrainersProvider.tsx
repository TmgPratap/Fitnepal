
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

import type { Trainer } from "../trainerTypes";
import type { TrainerPayload } from "../Services/trainerApi";

import {
    getTrainers,
    createTrainer,
    updateTrainer as updateTrainerRequest,
    deactivateTrainer,
} from "../Services/trainerApi";

import { getApiErrorMessage } from "../../../../Services/api/getApiErrorMessage";

interface TrainersContextType {
    trainers: Trainer[];
    isLoading: boolean;
    error: string | null;

    addTrainer: (
        trainer: TrainerPayload & { password: string }
    ) => Promise<Trainer>;

    updateTrainer: (
        trainer: Trainer,
        password?: string
    ) => Promise<Trainer>;

    deleteTrainer: (id: string) => Promise<void>;

    getTrainer: (id: string) => Trainer | undefined;
    refreshTrainers: () => Promise<void>;
}

const TrainersContext = createContext<
    TrainersContextType | undefined
>(undefined);

export function TrainersProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [trainers, setTrainers] = useState<Trainer[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Fetch trainers from Django
    const refreshTrainers = useCallback(async () => {
        setIsLoading(true);
        setError(null);

        try {
            const data = await getTrainers();
            setTrainers(data);
        } catch (err) {
            setError(getApiErrorMessage(err));
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        let mounted = true;

        async function loadTrainers() {
            try {
                const data = await getTrainers();

                if (mounted) {
                    setTrainers(data);
                    setError(null);
                }
            } catch (err) {
                if (mounted) {
                    setError(getApiErrorMessage(err));
                }
            } finally {
                if (mounted) {
                    setIsLoading(false);
                }
            }
        }

        void loadTrainers();

        return () => {
            mounted = false;
        };
    }, []);

    // Create trainer
    const addTrainer = async (
        trainer: TrainerPayload & { password: string }
    ) => {
        try {
            const createdTrainer = await createTrainer(trainer);

            setTrainers((previous) => [
                createdTrainer,
                ...previous,
            ]);

            setError(null);
            return createdTrainer;
        } catch (err) {
            setError(getApiErrorMessage(err));
            throw err;
        }
    };

    // Update trainer
    const updateTrainer = async (
        updatedTrainer: Trainer,
        password?: string
    ) => {
        const { id, ...trainerData } = updatedTrainer;

        try {
            const savedTrainer = await updateTrainerRequest(id, {
                ...trainerData,
                ...(password ? { password } : {}),
            });

            setTrainers((previous) =>
                previous.map((trainer) =>
                    trainer.id === savedTrainer.id
                        ? savedTrainer
                        : trainer
                )
            );

            setError(null);
            return savedTrainer;
        } catch (err) {
            setError(getApiErrorMessage(err));
            throw err;
        }
    };

    // Deactivate trainer account
    const deleteTrainer = async (id: string) => {
        try {
            await deactivateTrainer(id);

            setTrainers((previous) =>
                previous.filter((trainer) => trainer.id !== id)
            );

            setError(null);
        } catch (err) {
            setError(getApiErrorMessage(err));
            throw err;
        }
    };

    const getTrainer = (id: string) =>
        trainers.find((trainer) => trainer.id === id);

    return (
        <TrainersContext.Provider
            value={{
                trainers,
                isLoading,
                error,
                addTrainer,
                updateTrainer,
                deleteTrainer,
                getTrainer,
                refreshTrainers,
            }}
        >
            {children}
        </TrainersContext.Provider>
    );
}

export function useTrainers() {
    const context = useContext(TrainersContext);

    if (!context) {
        throw new Error(
            "useTrainers must be used inside TrainersProvider"
        );
    }

    return context;
}
