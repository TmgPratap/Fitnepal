
export type WorkoutPlanStatus = "Active" | "Inactive";

export type WorkoutGoal =
    | "Weight Loss"
    | "Muscle Building"
    | "Strength"
    | "General Fitness"
    | "Flexibility";

export type WorkoutDifficulty =
    | "Beginner"
    | "Intermediate"
    | "Advanced";

export interface WorkoutExercise {
    id: string;
    exerciseId?: string;
    exerciseName: string;
    sets: number;
    reps: string;
    rest: number;
    day: string;
}

export interface WorkoutPlan {
    id: string;
    name: string;
    description: string;
    goal: WorkoutGoal;
    difficulty: WorkoutDifficulty;
    durationWeeks: number;
    daysPerWeek: number;
    assignedTrainer: string;
    assignedTrainerId?: string;
    exercises: WorkoutExercise[];
    status: WorkoutPlanStatus;
    createdAt: string;
}

export type WorkoutPlanFormData = Omit<
    WorkoutPlan,
    "id" | "createdAt"
>;
