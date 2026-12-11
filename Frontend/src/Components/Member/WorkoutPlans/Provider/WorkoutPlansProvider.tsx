import {
    createContext,
    useContext,
    useMemo,
    useState,
    type ReactNode,
} from "react";

import { initialWorkoutPlans } from "../workoutPlanData";

import type {
    WorkoutDay,
    WorkoutPlan,
} from "../types";

interface WorkoutPlansContextType {
    workoutPlans: WorkoutPlan[];

    getWorkoutPlanById: (
        id: number
    ) => WorkoutPlan | undefined;

    getMemberWorkoutPlans: (
        memberId: number
    ) => WorkoutPlan[];

    getWorkoutDay: (
        planId: number,
        dayNumber: number
    ) => WorkoutDay | undefined;

    getActiveWorkoutPlan: (
        memberId: number
    ) => WorkoutPlan | undefined;
}

const WorkoutPlansContext =
    createContext<WorkoutPlansContextType | undefined>(
        undefined
    );

interface WorkoutPlansProviderProps {
    children: ReactNode;
}

export function WorkoutPlansProvider({
    children,
}: WorkoutPlansProviderProps) {
    const [workoutPlans] =
        useState<WorkoutPlan[]>(initialWorkoutPlans);

    const getWorkoutPlanById = (id: number) => {
        return workoutPlans.find(
            (plan) => plan.id === id
        );
    };

    const getMemberWorkoutPlans = (memberId: number) => {
        return workoutPlans.filter(
            (plan) => plan.memberId === memberId
        );
    };

    const getWorkoutDay = (
        planId: number,
        dayNumber: number
    ) => {
        const plan = workoutPlans.find(
            (item) => item.id === planId
        );

        return plan?.days.find(
            (day) => day.dayNumber === dayNumber
        );
    };

    const getActiveWorkoutPlan = (
        memberId: number
    ) => {
        return workoutPlans.find(
            (plan) =>
                plan.memberId === memberId &&
                plan.status === "Active"
        );
    };

    const value = useMemo(
        () => ({
            workoutPlans,
            getWorkoutPlanById,
            getMemberWorkoutPlans,
            getWorkoutDay,
            getActiveWorkoutPlan,
        }),
        [workoutPlans]
    );

    return (
        <WorkoutPlansContext.Provider value={value}>
            {children}
        </WorkoutPlansContext.Provider>
    );
}

export function useWorkoutPlans() {
    const context = useContext(
        WorkoutPlansContext
    );

    if (!context) {
        throw new Error(
            "useWorkoutPlans must be used inside WorkoutPlansProvider"
        );
    }

    return context;
}