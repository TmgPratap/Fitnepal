
export type TrainerStatus = "Active" | "Inactive";

export type TrainerGender = "Male" | "Female" | "Other" | "";

export type TrainerSpecialization =
    | "Strength Training"
    | "Weight Loss"
    | "Muscle Building"
    | "Cardio"
    | "Yoga"
    | "CrossFit"
    | "General Fitness";

export interface Trainer {
    id: string;
    name: string;
    email: string;
    phone: string;
    gender: TrainerGender;
    dateOfBirth: string;
    specialization: TrainerSpecialization;
    experience: number;
    certifications: string[];
    joiningDate: string;
    status: TrainerStatus;
    assignedMembers: number;
    bio?: string;
}
