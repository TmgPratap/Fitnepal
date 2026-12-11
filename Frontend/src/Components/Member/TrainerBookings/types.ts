export type TrainerStatus = "Active" | "Inactive";

export type BookingStatus =
    | "Pending"
    | "Confirmed"
    | "Cancelled"
    | "Completed";

export interface Trainer {
    id: number;
    name: string;
    email: string;
    phone: string;
    specialization: string;
    experienceYears: number;
    bio: string;
    status: TrainerStatus;
}

export interface AvailableSlot {
    startTime: string;
    endTime: string;
}

export interface TrainerBooking {
    id: number;
    memberId: number;
    memberName: string;

    trainerId: number;
    trainerName: string;
    trainerSpecialization: string;

    bookingDate: string;
    startTime: string;
    endTime: string;

    status: BookingStatus;
    notes: string;

    createdAt: string;
    updatedAt: string;
}

export interface CreateTrainerBookingData {
    trainerId: number;
    bookingDate: string;
    startTime: string;
    endTime: string;
    notes: string;
}