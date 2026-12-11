import { apiClient } from "../../../../Services/api/apiClient";
import type { Exercise } from "../exerciseTypes";

const EXERCISES_URL = "/exercises/";

export interface ExerciseFormData
    extends Omit<Exercise, "id" | "createdAt"> { }

export async function getExerciseList(): Promise<Exercise[]> {
    const response = await apiClient.get(EXERCISES_URL);

    // DRF pagination support
    return Array.isArray(response.data)
        ? response.data
        : response.data.results ?? [];
}

export async function getExerciseById(
    id: string
): Promise<Exercise> {
    const response = await apiClient.get(
        `${EXERCISES_URL}${id}/`
    );

    return response.data;
}

export async function createExercise(
    data: ExerciseFormData
): Promise<Exercise> {
    const response = await apiClient.post(
        EXERCISES_URL,
        data
    );

    return response.data;
}

export async function updateExercise(
    id: string,
    data: ExerciseFormData
): Promise<Exercise> {
    const response = await apiClient.patch(
        `${EXERCISES_URL}${id}/`,
        data
    );

    return response.data;
}

export async function deleteExercise(
    id: string
): Promise<void> {
    await apiClient.delete(
        `${EXERCISES_URL}${id}/`
    );
}