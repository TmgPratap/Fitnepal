export type WorkoutSessionStatus =
    | "In Progress"
    | "Completed"
    | "Cancelled";

export interface ExerciseSetLog {
    id: number;
    setNumber: number;
    targetReps: string;
    targetWeight?: number;
    actualReps: number | null;
    actualWeight: number | null;
    completed: boolean;
}

export interface SessionExercise {
    id: number;
    exerciseId: number;
    exerciseName: string;
    muscleGroup: string;
    equipment: string;
    targetSets: number;
    targetReps: string;
    restSeconds: number;
    instructions: string;
    sets: ExerciseSetLog[];
    completed: boolean;
}

export interface WorkoutSession {
    id: number;
    memberId: number;
    workoutPlanId: number;
    workoutDayId: number;
    workoutName: string;
    workoutFocus: string;
    sessionDate: string;
    startedAt: string;
    completedAt?: string;
    durationMinutes: number;
    status: WorkoutSessionStatus;
    exercises: SessionExercise[];
    notes: string;
    createdAt: string;
    updatedAt: string;
}

export interface StartWorkoutSessionData {
    workoutPlanId: number;
    workoutDayId: number;
}

export interface UpdateSetData {
    sessionExerciseId: number;
    setId: number;
    actualReps: number | null;
    actualWeight: number | null;
}

export interface CompleteExerciseData {
    sessionExerciseId: number;
}