
import { apiClient } from "../../../../Services/api/apiClient";

import type {
    Trainer,
    TrainerGender,
    TrainerSpecialization,
    TrainerStatus,
} from "../trainerTypes";

const TRAINERS_URL = "/trainers/";

interface TrainerApiResponse {
    id: string | number;
    name: string;
    email: string;
    first_name: string;
    last_name: string;
    phone: string;
    gender: TrainerGender;
    date_of_birth: string | null;
    specialization: string;
    experience_years: number;
    certifications: string[];
    bio: string;
    status: TrainerStatus;
    assigned_members: number;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

export type TrainerPayload = Omit<
    Trainer,
    "id" | "joiningDate" | "assignedMembers"
> & {
    password?: string;
};

interface TrainerApiPayload {
    email: string;
    first_name: string;
    last_name: string;
    phone: string;
    password?: string;
    gender: TrainerGender;
    date_of_birth: string | null;
    specialization: TrainerSpecialization;
    experience_years: number;
    certifications: string[];
    bio: string;
    status: TrainerStatus;
}

function mapTrainer(trainer: TrainerApiResponse): Trainer {
    return {
        id: String(trainer.id),
        name:
            trainer.name ||
            `${trainer.first_name} ${trainer.last_name}`.trim(),
        email: trainer.email,
        phone: trainer.phone ?? "",
        gender: trainer.gender ?? "",
        dateOfBirth: trainer.date_of_birth ?? "",
        specialization:
            trainer.specialization as TrainerSpecialization,
        experience: trainer.experience_years,
        certifications: trainer.certifications ?? [],
        joiningDate: trainer.created_at.slice(0, 10),
        status: trainer.status,
        assignedMembers: trainer.assigned_members ?? 0,
        bio: trainer.bio ?? "",
    };
}

function mapPayload(trainer: TrainerPayload): TrainerApiPayload {
    const nameParts = trainer.name.trim().split(/\s+/);

    const firstName = nameParts[0] ?? "";
    const lastName = nameParts.slice(1).join(" ");

    return {
        email: trainer.email.trim(),
        first_name: firstName,
        last_name: lastName,
        phone: trainer.phone.trim(),
        ...(trainer.password
            ? { password: trainer.password }
            : {}),
        gender: trainer.gender,
        date_of_birth: trainer.dateOfBirth || null,
        specialization: trainer.specialization,
        experience_years: trainer.experience,
        certifications: trainer.certifications,
        bio: trainer.bio ?? "",
        status: trainer.status,
    };
}

export async function getTrainers(): Promise<Trainer[]> {
    const response = await apiClient.get<
        TrainerApiResponse[] | { results: TrainerApiResponse[] }
    >(TRAINERS_URL);

    const data = Array.isArray(response.data)
        ? response.data
        : response.data.results;

    return data.map(mapTrainer);
}

export async function createTrainer(
    trainer: TrainerPayload & { password: string }
): Promise<Trainer> {
    const response = await apiClient.post<TrainerApiResponse>(
        TRAINERS_URL,
        mapPayload(trainer)
    );

    return mapTrainer(response.data);
}

export async function updateTrainer(
    id: string,
    trainer: TrainerPayload
): Promise<Trainer> {
    const response = await apiClient.patch<TrainerApiResponse>(
        `${TRAINERS_URL}${id}/`,
        mapPayload(trainer)
    );

    return mapTrainer(response.data);
}

export async function deactivateTrainer(id: string): Promise<void> {
    await apiClient.delete(`${TRAINERS_URL}${id}/`);
}
