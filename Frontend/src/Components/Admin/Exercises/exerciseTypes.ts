export type ExerciseStatus = "Active" | "Inactive";

export type ExerciseCategory =
    | "Strength"
    | "Cardio"
    | "Flexibility"
    | "Balance"
    | "Functional";

export type MuscleGroup =
    | "Chest"
    | "Back"
    | "Shoulders"
    | "Arms"
    | "Legs"
    | "Core"
    | "Full Body";

export type ExerciseDifficulty =
    | "Beginner"
    | "Intermediate"
    | "Advanced";

export interface Exercise {
    id: string;
    name: string;
    category: ExerciseCategory;
    muscleGroup: MuscleGroup;
    difficulty: ExerciseDifficulty;
    equipment: string[];
    instructions: string[];
    description: string;
    duration: number;
    caloriesBurned: number;
    status: ExerciseStatus;
    createdAt: string;
}