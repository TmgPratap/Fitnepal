
import { apiClient } from "../../../../Services/api/apiClient";

import type {
    WorkoutPlan,
    WorkoutPlanFormData,
    WorkoutExercise,
} from "../workoutPlanTypes";

const WORKOUT_PLANS_URL = "/workout-plans/";

// --------------------------------------------------
// Backend response types
// --------------------------------------------------

interface ApiWorkoutExercise {
    id: string | number;
    exerciseId: string | number;
    exerciseName: string;
    sets: number;
    reps: string;
    rest: number;
    day: string;
}

interface ApiWorkoutPlan {
    id: string | number;
    name: string;
    description: string;
    goal: WorkoutPlan["goal"];
    difficulty: WorkoutPlan["difficulty"];
    durationWeeks: number;
    daysPerWeek: number;
    assignedTrainer: string | number;
    assignedTrainerName: string;
    exercises: ApiWorkoutExercise[];
    status: WorkoutPlan["status"];
    createdAt: string;
}

// --------------------------------------------------
// API payload types
// --------------------------------------------------

interface WorkoutPlanPayload {
    name: string;
    description: string;
    goal: WorkoutPlan["goal"];
    difficulty: WorkoutPlan["difficulty"];
    durationWeeks: number;
    daysPerWeek: number;
    assignedTrainer: string;
    exercises: {
        exerciseId: string;
        sets: number;
        reps: string;
        rest: number;
        day: string;
    }[];
    status: WorkoutPlan["status"];
}

// --------------------------------------------------
// Response mapping
// --------------------------------------------------

function mapWorkoutExercise(
    exercise: ApiWorkoutExercise
): WorkoutExercise {
    return {
        id: String(exercise.id),
        exerciseId: String(exercise.exerciseId),
        exerciseName: exercise.exerciseName,
        sets: exercise.sets,
        reps: exercise.reps,
        rest: exercise.rest,
        day: exercise.day,
    };
}

function mapWorkoutPlan(
    plan: ApiWorkoutPlan
): WorkoutPlan {
    return {
        id: String(plan.id),
        name: plan.name,
        description: plan.description,
        goal: plan.goal,
        difficulty: plan.difficulty,
        durationWeeks: plan.durationWeeks,
        daysPerWeek: plan.daysPerWeek,
        assignedTrainer: plan.assignedTrainerName,
        assignedTrainerId: String(plan.assignedTrainer),
        exercises: plan.exercises.map(mapWorkoutExercise),
        status: plan.status,
        createdAt: plan.createdAt,
    };
}

// --------------------------------------------------
// Request mapping
// --------------------------------------------------

function mapWorkoutPlanPayload(
    data: WorkoutPlanFormData
): WorkoutPlanPayload {
    if (!data.assignedTrainerId) {
        throw new Error("Please select a trainer.");
    }

    const exercises = data.exercises.map((exercise) => {
        if (!exercise.exerciseId) {
            throw new Error(
                `Please select an exercise for ${exercise.day}.`
            );
        }

        return {
            exerciseId: exercise.exerciseId,
            sets: exercise.sets,
            reps: exercise.reps,
            rest: exercise.rest,
            day: exercise.day,
        };
    });

    return {
        name: data.name,
        description: data.description,
        goal: data.goal,
        difficulty: data.difficulty,
        durationWeeks: data.durationWeeks,
        daysPerWeek: data.daysPerWeek,
        assignedTrainer: data.assignedTrainerId,
        exercises,
        status: data.status,
    };
}

// --------------------------------------------------
// GET workout plans
// --------------------------------------------------

export async function getWorkoutPlanList(): Promise<WorkoutPlan[]> {
    const response = await apiClient.get(WORKOUT_PLANS_URL);

    const plans: ApiWorkoutPlan[] = Array.isArray(response.data)
        ? response.data
        : response.data.results ?? [];

    return plans.map(mapWorkoutPlan);
}

// --------------------------------------------------
// GET workout plan by ID
// --------------------------------------------------

export async function getWorkoutPlanById(
    id: string
): Promise<WorkoutPlan> {
    const response = await apiClient.get(
        `${WORKOUT_PLANS_URL}${id}/`
    );

    return mapWorkoutPlan(response.data);
}

// --------------------------------------------------
// CREATE workout plan
// --------------------------------------------------

export async function createWorkoutPlan(
    data: WorkoutPlanFormData
): Promise<WorkoutPlan> {
    const payload = mapWorkoutPlanPayload(data);

    const response = await apiClient.post(
        WORKOUT_PLANS_URL,
        payload
    );

    return mapWorkoutPlan(response.data);
}

// --------------------------------------------------
// UPDATE workout plan
// --------------------------------------------------

export async function updateWorkoutPlan(
    id: string,
    data: WorkoutPlanFormData
): Promise<WorkoutPlan> {
    const payload = mapWorkoutPlanPayload(data);

    const response = await apiClient.patch(
        `${WORKOUT_PLANS_URL}${id}/`,
        payload
    );

    return mapWorkoutPlan(response.data);
}

// --------------------------------------------------
// DELETE workout plan
// --------------------------------------------------

export async function deleteWorkoutPlan(
    id: string
): Promise<void> {
    await apiClient.delete(`${WORKOUT_PLANS_URL}${id}/`);
}
