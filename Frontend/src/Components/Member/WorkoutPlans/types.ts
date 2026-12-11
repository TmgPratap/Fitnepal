export type WorkoutPlanStatus =
    | "Active"
    | "Completed"
    | "Upcoming";

export interface WorkoutExercise {
    id: number;
    name: string;
    muscleGroup: string;
    equipment: string;
    sets: number;
    reps: string;
    restSeconds: number;
    durationMinutes?: number;
    instructions: string;
}

export interface WorkoutDay {
    id: number;
    dayNumber: number;
    dayName: string;
    focus: string;
    exercises: WorkoutExercise[];
    isRestDay: boolean;
}

export interface WorkoutPlan {
    id: number;
    memberId: number;
    name: string;
    description: string;
    trainerId: number;
    trainerName: string;
    goal: string;
    experienceLevel: string;
    durationWeeks: number;
    startDate: string;
    endDate: string;
    status: WorkoutPlanStatus;
    days: WorkoutDay[];
    createdAt: string;
    updatedAt: string;
}