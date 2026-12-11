import {
    createContext,
    useCallback,
    useContext,
    useMemo,
    useState,
    type ReactNode,
} from "react";

import { initialWorkoutSessions } from "../workoutSessionData";

import type {
    CompleteExerciseData,
    ExerciseSetLog,
    StartWorkoutSessionData,
    UpdateSetData,
    WorkoutSession,
} from "../types";

interface MemberWorkoutSessionsContextType {
    sessions: WorkoutSession[];

    getSessionById: (
        sessionId: number
    ) => WorkoutSession | undefined;

    getMemberSessions: (
        memberId: number
    ) => WorkoutSession[];

    getCompletedSessions: (
        memberId: number
    ) => WorkoutSession[];

    getInProgressSession: (
        memberId: number
    ) => WorkoutSession | undefined;

    startSession: (
        data: StartWorkoutSessionData
    ) => WorkoutSession;

    updateSet: (
        data: UpdateSetData
    ) => void;

    completeExercise: (
        data: CompleteExerciseData
    ) => void;

    completeSession: (
        sessionId: number,
        notes?: string
    ) => void;

    cancelSession: (
        sessionId: number
    ) => void;
}

const MemberWorkoutSessionsContext =
    createContext<
        MemberWorkoutSessionsContextType | undefined
    >(undefined);

interface ProviderProps {
    children: ReactNode;
}

const MEMBER_ID = 1;

const createSessionSets = (
    sets: number,
    reps: string,
    startingId: number
): ExerciseSetLog[] => {
    return Array.from(
        { length: sets },
        (_, index) => ({
            id: startingId + index,
            setNumber: index + 1,
            targetReps: reps,
            actualReps: null,
            actualWeight: null,
            completed: false,
        })
    );
};

export function MemberWorkoutSessionsProvider({
    children,
}: ProviderProps) {
    const [sessions, setSessions] = useState<
        WorkoutSession[]
    >(initialWorkoutSessions);

    const getSessionById = useCallback(
        (sessionId: number) => {
            return sessions.find(
                (session) => session.id === sessionId
            );
        },
        [sessions]
    );

    const getMemberSessions = useCallback(
        (memberId: number) => {
            return sessions.filter(
                (session) =>
                    session.memberId === memberId
            );
        },
        [sessions]
    );

    const getCompletedSessions = useCallback(
        (memberId: number) => {
            return sessions.filter(
                (session) =>
                    session.memberId === memberId &&
                    session.status === "Completed"
            );
        },
        [sessions]
    );

    const getInProgressSession = useCallback(
        (memberId: number) => {
            return sessions.find(
                (session) =>
                    session.memberId === memberId &&
                    session.status === "In Progress"
            );
        },
        [sessions]
    );

    const startSession = useCallback(
        (data: StartWorkoutSessionData) => {
            const existingSession =
                sessions.find(
                    (session) =>
                        session.memberId === MEMBER_ID &&
                        session.status === "In Progress"
                );

            if (existingSession) {
                return existingSession;
            }

            const now = new Date();

            const session: WorkoutSession = {
                id:
                    sessions.length > 0
                        ? Math.max(
                            ...sessions.map(
                                (item) => item.id
                            )
                        ) + 1
                        : 1,

                memberId: MEMBER_ID,

                workoutPlanId:
                    data.workoutPlanId,

                workoutDayId:
                    data.workoutDayId,

                workoutName:
                    "Workout Session",

                workoutFocus:
                    "Training Session",

                sessionDate:
                    now
                        .toISOString()
                        .split("T")[0],

                startedAt:
                    now.toISOString(),

                durationMinutes: 0,

                status: "In Progress",

                exercises: [],

                notes: "",

                createdAt:
                    now.toISOString(),

                updatedAt:
                    now.toISOString(),
            };

            setSessions((current) => [
                ...current,
                session,
            ]);

            return session;
        },
        [sessions]
    );

    const updateSet = useCallback(
        (data: UpdateSetData) => {
            setSessions((current) =>
                current.map((session) => ({
                    ...session,

                    exercises:
                        session.exercises.map(
                            (exercise) => {
                                if (
                                    exercise.id !==
                                    data.sessionExerciseId
                                ) {
                                    return exercise;
                                }

                                return {
                                    ...exercise,

                                    sets: exercise.sets.map(
                                        (set) =>
                                            set.id ===
                                                data.setId
                                                ? {
                                                    ...set,
                                                    actualReps:
                                                        data.actualReps,
                                                    actualWeight:
                                                        data.actualWeight,
                                                    completed:
                                                        data.actualReps !==
                                                        null &&
                                                        data.actualReps >
                                                        0,
                                                }
                                                : set
                                    ),
                                };
                            }
                        ),
                }))
            );
        },
        []
    );

    const completeExercise = useCallback(
        (data: CompleteExerciseData) => {
            setSessions((current) =>
                current.map((session) => ({
                    ...session,

                    exercises:
                        session.exercises.map(
                            (exercise) =>
                                exercise.id ===
                                    data.sessionExerciseId
                                    ? {
                                        ...exercise,
                                        completed:
                                            true,
                                    }
                                    : exercise
                        ),
                }))
            );
        },
        []
    );

    const completeSession = useCallback(
        (
            sessionId: number,
            notes = ""
        ) => {
            const now = new Date();

            setSessions((current) =>
                current.map((session) => {
                    if (
                        session.id !==
                        sessionId
                    ) {
                        return session;
                    }

                    const started =
                        new Date(
                            session.startedAt
                        );

                    const duration = Math.max(
                        1,
                        Math.round(
                            (now.getTime() -
                                started.getTime()) /
                            60000
                        )
                    );

                    return {
                        ...session,

                        status:
                            "Completed",

                        completedAt:
                            now.toISOString(),

                        durationMinutes:
                            duration,

                        notes,

                        updatedAt:
                            now.toISOString(),
                    };
                })
            );
        },
        []
    );

    const cancelSession = useCallback(
        (sessionId: number) => {
            setSessions((current) =>
                current.map((session) =>
                    session.id === sessionId
                        ? {
                            ...session,
                            status: "Cancelled",
                            updatedAt:
                                new Date().toISOString(),
                        }
                        : session
                )
            );
        },
        []
    );

    const value = useMemo(
        () => ({
            sessions,
            getSessionById,
            getMemberSessions,
            getCompletedSessions,
            getInProgressSession,
            startSession,
            updateSet,
            completeExercise,
            completeSession,
            cancelSession,
        }),
        [
            sessions,
            getSessionById,
            getMemberSessions,
            getCompletedSessions,
            getInProgressSession,
            startSession,
            updateSet,
            completeExercise,
            completeSession,
            cancelSession,
        ]
    );

    return (
        <MemberWorkoutSessionsContext.Provider
            value={value}
        >
            {children}
        </MemberWorkoutSessionsContext.Provider>
    );
}

export function useMemberWorkoutSessions() {
    const context = useContext(
        MemberWorkoutSessionsContext
    );

    if (!context) {
        throw new Error(
            "useMemberWorkoutSessions must be used inside MemberWorkoutSessionsProvider"
        );
    }

    return context;
}