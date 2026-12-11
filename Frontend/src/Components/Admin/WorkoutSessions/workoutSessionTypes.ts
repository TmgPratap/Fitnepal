export type WorkoutSessionStatus =
    | "Scheduled"
    | "In Progress"
    | "Completed"
    | "Cancelled";

export interface WorkoutSession {
    id: string;
    title: string;
    date: string;
    startTime: string;
    durationMinutes: number;
    trainerName: string;
    location: string;
    capacity: number;
    enrolled: number;
    status: WorkoutSessionStatus;
    description: string;
    createdAt: string;
}

export type WorkoutSessionFormData = Omit<
    WorkoutSession,
    "id" | "createdAt"
>;