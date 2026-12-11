
import { apiClient } from "./apiClient";

// --------------------------------------------------
// Constants
// --------------------------------------------------

const DAILY_ASSIGNMENTS_URL = "/workout-plans/assignments/";

// --------------------------------------------------
// Types
// --------------------------------------------------

export type DailyWorkoutAssignmentStatus =
    | "Assigned"
    | "In Progress"
    | "Completed"
    | "Missed";

export interface DailyWorkoutExercise {
    id: string;
    exerciseName: string;
    sets: number;
    reps: string;
    rest: number;
    day: string;
    instructions: string[];
}

export interface DailyWorkoutAssignment {
    id: string;
    memberId: string;
    memberName: string;
    trainerId: string;
    trainerName: string;
    workoutPlanId: string;
    workoutPlanName: string;
    scheduledDate: string;
    status: DailyWorkoutAssignmentStatus;
    notes: string;
    exercises: DailyWorkoutExercise[];
    createdAt: string;
    updatedAt: string;
}

export interface DailyWorkoutAssignmentFormData {
    memberId: string;
    trainerId: string;
    workoutPlanId: string;
    scheduledDate: string;
    notes: string;
}

export type DailyWorkoutAssignmentUpdateData = Partial<
    Pick<DailyWorkoutAssignmentFormData, "scheduledDate" | "notes">
>;

// --------------------------------------------------
// Backend response types
// --------------------------------------------------

interface ApiDailyWorkoutExercise {
    id: string | number;
    exerciseName: string;
    sets: number;
    reps: string;
    rest: number;
    day: string;
    instructions: string[];
}

interface ApiDailyWorkoutAssignment {
    id: string;
    memberId: string | number;
    memberName: string;
    trainerId: string | number;
    trainerName: string;
    workoutPlanId: string;
    workoutPlanName: string;
    scheduledDate: string;
    status: DailyWorkoutAssignmentStatus;
    notes: string;
    exercises: ApiDailyWorkoutExercise[];
    createdAt: string;
    updatedAt: string;
}

// --------------------------------------------------
// Response mapping
// --------------------------------------------------

function mapDailyWorkoutExercise(
    exercise: ApiDailyWorkoutExercise
): DailyWorkoutExercise {
    return {
        id: String(exercise.id),
        exerciseName: exercise.exerciseName,
        sets: exercise.sets,
        reps: exercise.reps,
        rest: exercise.rest,
        day: exercise.day,
        instructions: exercise.instructions ?? [],
    };
}

function mapDailyWorkoutAssignment(
    assignment: ApiDailyWorkoutAssignment
): DailyWorkoutAssignment {
    return {
        id: String(assignment.id),
        memberId: String(assignment.memberId),
        memberName: assignment.memberName,
        trainerId: String(assignment.trainerId),
        trainerName: assignment.trainerName,
        workoutPlanId: String(assignment.workoutPlanId),
        workoutPlanName: assignment.workoutPlanName,
        scheduledDate: assignment.scheduledDate,
        status: assignment.status,
        notes: assignment.notes ?? "",
        exercises: assignment.exercises.map(
            mapDailyWorkoutExercise
        ),
        createdAt: assignment.createdAt,
        updatedAt: assignment.updatedAt,
    };
}

// --------------------------------------------------
// GET all daily assignments
// --------------------------------------------------

export async function getDailyWorkoutAssignments():
    Promise<DailyWorkoutAssignment[]> {
    const response = await apiClient.get(DAILY_ASSIGNMENTS_URL);

    const assignments: ApiDailyWorkoutAssignment[] =
        Array.isArray(response.data)
            ? response.data
            : response.data.results ?? [];

    return assignments.map(mapDailyWorkoutAssignment);
}

// --------------------------------------------------
// GET daily assignment by ID
// --------------------------------------------------

export async function getDailyWorkoutAssignmentById(
    id: string
): Promise<DailyWorkoutAssignment> {
    const response = await apiClient.get(
        `${DAILY_ASSIGNMENTS_URL}${id}/`
    );

    return mapDailyWorkoutAssignment(response.data);
}

// --------------------------------------------------
// CREATE daily assignment
// --------------------------------------------------

export async function createDailyWorkoutAssignment(
    data: DailyWorkoutAssignmentFormData
): Promise<DailyWorkoutAssignment> {
    const response = await apiClient.post(
        DAILY_ASSIGNMENTS_URL,
        data
    );

    return mapDailyWorkoutAssignment(response.data);
}

// --------------------------------------------------
// UPDATE daily assignment
// --------------------------------------------------

export async function updateDailyWorkoutAssignment(
    id: string,
    data: DailyWorkoutAssignmentUpdateData
): Promise<DailyWorkoutAssignment> {
    const response = await apiClient.patch(
        `${DAILY_ASSIGNMENTS_URL}${id}/`,
        data
    );

    return mapDailyWorkoutAssignment(response.data);
}

// --------------------------------------------------
// DELETE daily assignment
// --------------------------------------------------

export async function deleteDailyWorkoutAssignment(
    id: string
): Promise<void> {
    await apiClient.delete(`${DAILY_ASSIGNMENTS_URL}${id}/`);
}
