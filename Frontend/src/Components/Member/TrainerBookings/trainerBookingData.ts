import type {
    AvailableSlot,
    Trainer,
    TrainerBooking,
} from "./types";

export const initialTrainers: Trainer[] = [
    {
        id: 2,
        name: "Aayush Sharma",
        email: "aayush@fittrack.com",
        phone: "9800000001",
        specialization: "Strength Training",
        experienceYears: 5,
        bio: "Certified fitness trainer specializing in strength and conditioning.",
        status: "Active",
    },
    {
        id: 3,
        name: "Sanjay Thapa",
        email: "sanjay@fittrack.com",
        phone: "9800000002",
        specialization: "Weight Loss",
        experienceYears: 4,
        bio: "Focused on sustainable weight-loss and fitness programs.",
        status: "Active",
    },
    {
        id: 4,
        name: "Priya Gurung",
        email: "priya@fittrack.com",
        phone: "9800000003",
        specialization: "Yoga & Flexibility",
        experienceYears: 6,
        bio: "Specializes in yoga, mobility, flexibility, and recovery-focused training.",
        status: "Active",
    },
];

export const trainerAvailability: Record<
    number,
    Record<number, AvailableSlot[]>
> = {
    2: {
        0: [
            {
                startTime: "14:00:00",
                endTime: "15:00:00",
            },
            {
                startTime: "15:00:00",
                endTime: "16:00:00",
            },
            {
                startTime: "16:00:00",
                endTime: "17:00:00",
            },
            {
                startTime: "17:00:00",
                endTime: "18:00:00",
            },
        ],
    },

    3: {
        2: [
            {
                startTime: "09:00:00",
                endTime: "10:00:00",
            },
            {
                startTime: "10:00:00",
                endTime: "11:00:00",
            },
            {
                startTime: "11:00:00",
                endTime: "12:00:00",
            },
        ],
    },

    4: {
        4: [
            {
                startTime: "15:00:00",
                endTime: "16:00:00",
            },
            {
                startTime: "16:00:00",
                endTime: "17:00:00",
            },
            {
                startTime: "17:00:00",
                endTime: "18:00:00",
            },
        ],
    },
};

export const initialTrainerBookings: TrainerBooking[] = [];