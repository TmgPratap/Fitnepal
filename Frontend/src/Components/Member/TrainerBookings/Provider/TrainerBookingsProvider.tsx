
import {
    createContext,
    useCallback,
    useContext,
    useMemo,
    useState,
    type ReactNode,
} from "react";

import {
    initialTrainerBookings,
    initialTrainers,
    trainerAvailability,
} from "../trainerBookingData";

import type {
    AvailableSlot,
    CreateTrainerBookingData,
    Trainer,
    TrainerBooking,
} from "../types";

interface TrainerBookingsContextValue {
    trainers: Trainer[];
    bookings: TrainerBooking[];

    getTrainerById: (id: number) => Trainer | undefined;

    getAvailableSlots: (
        trainerId: number,
        date: string
    ) => AvailableSlot[];

    createBooking: (
        data: CreateTrainerBookingData
    ) => TrainerBooking;

    cancelBooking: (bookingId: number) => void;

    getBookingById: (
        bookingId: number
    ) => TrainerBooking | undefined;

    getMemberBookings: (
        memberId: number
    ) => TrainerBooking[];
}

const TrainerBookingsContext =
    createContext<TrainerBookingsContextValue | undefined>(
        undefined
    );

interface TrainerBookingsProviderProps {
    children: ReactNode;
}

const getTodayDate = () => {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
};

// Validate YYYY-MM-DD without UTC conversion.
const isValidDate = (date: string) => {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);

    if (!match) return false;

    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);

    const parsedDate = new Date(year, month - 1, day);

    return (
        parsedDate.getFullYear() === year &&
        parsedDate.getMonth() === month - 1 &&
        parsedDate.getDate() === day
    );
};

export function TrainerBookingsProvider({
    children,
}: TrainerBookingsProviderProps) {
    const [trainers] = useState<Trainer[]>(initialTrainers);

    const [bookings, setBookings] = useState<TrainerBooking[]>(
        initialTrainerBookings
    );

    const getTrainerById = useCallback(
        (id: number) =>
            trainers.find((trainer) => trainer.id === id),
        [trainers]
    );

    const getAvailableSlots = useCallback(
        (trainerId: number, date: string): AvailableSlot[] => {
            if (!trainerId || !date || !isValidDate(date)) {
                return [];
            }

            const today = getTodayDate();

            if (date < today) return [];

            const selectedDate = new Date(
                Number(date.slice(0, 4)),
                Number(date.slice(5, 7)) - 1,
                Number(date.slice(8, 10))
            );

            const dayOfWeek =
                selectedDate.getDay() === 0
                    ? 6
                    : selectedDate.getDay() - 1;

            const trainerSlots =
                trainerAvailability[trainerId]?.[dayOfWeek] ?? [];

            const bookedSlots = bookings.filter(
                (booking) =>
                    booking.trainerId === trainerId &&
                    booking.bookingDate === date &&
                    ["Pending", "Confirmed"].includes(booking.status)
            );

            return trainerSlots.filter((slot) => {
                if (date === today) {
                    const now = new Date();
                    const currentMinutes =
                        now.getHours() * 60 + now.getMinutes();

                    const [hours, minutes] =
                        slot.startTime.split(":").map(Number);

                    if (hours * 60 + minutes <= currentMinutes) {
                        return false;
                    }
                }

                return !bookedSlots.some(
                    (booking) =>
                        booking.startTime === slot.startTime &&
                        booking.endTime === slot.endTime
                );
            });
        },
        [bookings]
    );

    const createBooking = useCallback(
        (data: CreateTrainerBookingData) => {
            const trainer = getTrainerById(data.trainerId);

            if (!trainer) {
                throw new Error("Trainer not found.");
            }

            if (trainer.status !== "Active") {
                throw new Error("This trainer is currently unavailable.");
            }

            const today = getTodayDate();

            if (!isValidDate(data.bookingDate)) {
                throw new Error("Please select a valid booking date.");
            }

            if (data.bookingDate < today) {
                throw new Error(
                    "You cannot book a trainer for a past date."
                );
            }

            const availableSlots = getAvailableSlots(
                data.trainerId,
                data.bookingDate
            );

            const selectedSlotExists = availableSlots.some(
                (slot) =>
                    slot.startTime === data.startTime &&
                    slot.endTime === data.endTime
            );

            if (!selectedSlotExists) {
                throw new Error(
                    "The selected time slot is unavailable. Please select another."
                );
            }

            const now = new Date();

            const booking: TrainerBooking = {
                id:
                    bookings.length > 0
                        ? Math.max(...bookings.map((item) => item.id)) + 1
                        : 1,

                memberId: 1,
                memberName: "Ram Sharma",

                trainerId: trainer.id,
                trainerName: trainer.name,
                trainerSpecialization: trainer.specialization,

                bookingDate: data.bookingDate,
                startTime: data.startTime,
                endTime: data.endTime,

                status: "Pending",
                notes: data.notes,

                createdAt: now.toISOString(),
                updatedAt: now.toISOString(),
            };

            setBookings((current) => [...current, booking]);

            return booking;
        },
        [bookings, getAvailableSlots, getTrainerById]
    );

    const cancelBooking = useCallback(
        (bookingId: number) => {
            setBookings((current) =>
                current.map((booking) => {
                    if (booking.id !== bookingId) return booking;

                    if (
                        booking.status === "Completed" ||
                        booking.status === "Cancelled"
                    ) {
                        return booking;
                    }

                    return {
                        ...booking,
                        status: "Cancelled",
                        updatedAt: new Date().toISOString(),
                    };
                })
            );
        },
        []
    );

    const getBookingById = useCallback(
        (bookingId: number) =>
            bookings.find((booking) => booking.id === bookingId),
        [bookings]
    );

    const getMemberBookings = useCallback(
        (memberId: number) =>
            bookings.filter((booking) => booking.memberId === memberId),
        [bookings]
    );

    const value = useMemo(
        () => ({
            trainers,
            bookings,
            getTrainerById,
            getAvailableSlots,
            createBooking,
            cancelBooking,
            getBookingById,
            getMemberBookings,
        }),
        [
            trainers,
            bookings,
            getTrainerById,
            getAvailableSlots,
            createBooking,
            cancelBooking,
            getBookingById,
            getMemberBookings,
        ]
    );

    return (
        <TrainerBookingsContext.Provider value={value}>
            {children}
        </TrainerBookingsContext.Provider>
    );
}

export function useTrainerBookings() {
    const context = useContext(TrainerBookingsContext);

    if (!context) {
        throw new Error(
            "useTrainerBookings must be used inside TrainerBookingsProvider"
        );
    }

    return context;
}
