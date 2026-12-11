
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

import type { MembershipPlan } from "../membershipPlanTypes";

import {
    getMembershipPlans,
    createMembershipPlan,
    updateMembershipPlan,
    deleteMembershipPlan,
} from "../Services/membershipPlanApi";

interface MembershipPlansContextValue {
    plans: MembershipPlan[];
    isLoading: boolean;
    error: string | null;

    addPlan: (
        plan: Omit<MembershipPlan, "id" | "createdAt">
    ) => Promise<MembershipPlan>;

    updatePlan: (
        plan: MembershipPlan
    ) => Promise<MembershipPlan>;

    deletePlan: (id: string) => Promise<void>;

    getPlan: (id: string) => MembershipPlan | undefined;

    refreshPlans: () => Promise<void>;
}

const MembershipPlansContext =
    createContext<MembershipPlansContextValue | undefined>(undefined);

export function MembershipPlansProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [plans, setPlans] = useState<MembershipPlan[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const refreshPlans = useCallback(async () => {
        setIsLoading(true);
        setError(null);

        try {
            const data = await getMembershipPlans();
            setPlans(data);
        } catch (err) {
            const message =
                err instanceof Error
                    ? err.message
                    : "Unable to load membership plans.";

            setError(message);
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        let mounted = true;

        async function loadPlans() {
            try {
                const data = await getMembershipPlans();

                if (mounted) {
                    setPlans(data);
                    setError(null);
                }
            } catch (err) {
                if (mounted) {
                    setError(
                        err instanceof Error
                            ? err.message
                            : "Unable to load membership plans."
                    );
                }
            } finally {
                if (mounted) {
                    setIsLoading(false);
                }
            }
        }

        loadPlans();

        return () => {
            mounted = false;
        };
    }, []);

    const addPlan = async (
        plan: Omit<MembershipPlan, "id" | "createdAt">
    ) => {
        const createdPlan = await createMembershipPlan(plan);

        setPlans((current) => [
            createdPlan,
            ...current,
        ]);

        return createdPlan;
    };

    const updatePlan = async (updatedPlan: MembershipPlan) => {
        const { id, createdAt, ...payload } = updatedPlan;

        const savedPlan = await updateMembershipPlan(id, payload);

        setPlans((current) =>
            current.map((plan) =>
                plan.id === savedPlan.id ? savedPlan : plan
            )
        );

        return savedPlan;
    };

    const deletePlan = async (id: string) => {
        await deleteMembershipPlan(id);

        setPlans((current) =>
            current.filter((plan) => plan.id !== id)
        );
    };

    const getPlan = (id: string) =>
        plans.find((plan) => plan.id === id);

    return (
        <MembershipPlansContext.Provider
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
        </MembershipPlansContext.Provider>
    );
}

export function useMembershipPlans() {
    const context = useContext(MembershipPlansContext);

    if (!context) {
        throw new Error(
            "useMembershipPlans must be used inside MembershipPlansProvider"
        );
    }

    return context;
}
