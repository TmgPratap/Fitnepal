import {
    createContext,
    useCallback,
    useContext,
    useState,
    type ReactNode,
} from "react";

import type {
    WorkoutSession,
    WorkoutSessionFormData,
} from "../workoutSessionTypes";

import { workoutSessionData } from "../workoutSessionData";

interface WorkoutSessionsContextType {
    sessions: WorkoutSession[];
    addSession: (session: WorkoutSessionFormData) => void;
    updateSession: (session: WorkoutSession) => void;
    deleteSession: (id: string) => void;
    getSession: (id: string) => WorkoutSession | undefined;
}

const WorkoutSessionsContext =
    createContext<WorkoutSessionsContextType | null>(null);

export function WorkoutSessionsProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [sessions, setSessions] =
        useState<WorkoutSession[]>(workoutSessionData);

    const addSession = useCallback((data: WorkoutSessionFormData) => {
        const newSession: WorkoutSession = {
            ...data,
            id: `SES${Date.now()}`,
            createdAt: new Date().toISOString().split("T")[0],
        };

        setSessions((previous) => [newSession, ...previous]);
    }, []);

    const updateSession = useCallback((updatedSession: WorkoutSession) => {
        setSessions((previous) =>
            previous.map((session) =>
                session.id === updatedSession.id ? updatedSession : session
            )
        );
    }, []);

    const deleteSession = useCallback((id: string) => {
        setSessions((previous) =>
            previous.filter((session) => session.id !== id)
        );
    }, []);

    const getSession = useCallback(
        (id: string) => sessions.find((session) => session.id === id),
        [sessions]
    );

    return (
        <WorkoutSessionsContext.Provider
            value={{
                sessions,
                addSession,
                updateSession,
                deleteSession,
                getSession,
            }}
        >
            {children}
        </WorkoutSessionsContext.Provider>
    );
}

export function useWorkoutSessions() {
    const context = useContext(WorkoutSessionsContext);

    if (!context) {
        throw new Error(
            "useWorkoutSessions must be used inside WorkoutSessionsProvider"
        );
    }

    return context;
}