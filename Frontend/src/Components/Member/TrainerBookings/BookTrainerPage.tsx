import {
    ArrowLeft,
    CalendarDays,
    CheckCircle2,
    UserRound,
} from "lucide-react";

import {
    Button,
    Card,
    Input,
    Textarea,
} from "../../../Components/UI";

import BookingSummary from "./components/BookingSummary";
import TimeSlotSelector from "./components/TimeSlotSelector";
import TrainerCard from "./components/TrainerCard";

import { useTrainerBookings } from "./Provider/TrainerBookingsProvider";

import type {
    AvailableSlot,
    Trainer,
} from "./types";
import { useState } from "react";

interface BookTrainerPageProps {
    onBack?: () => void;
    onBookingCreated?: () => void;
}

export default function BookTrainerPage({
    onBack,
    onBookingCreated,
}: BookTrainerPageProps) {
    const {
        trainers,
        getAvailableSlots,
        createBooking,
    } = useTrainerBookings();

    const [selectedTrainer, setSelectedTrainer] = useState<Trainer>();
    const [selectedDate, setSelectedDate] = useState("");
    const [selectedSlot, setSelectedSlot] = useState<AvailableSlot>();
    const [notes, setNotes] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const availableSlots =
        selectedTrainer && selectedDate
            ? getAvailableSlots(
                selectedTrainer.id,
                selectedDate
            )
            : [];

    const getTodayDate = () => {
        const today = new Date();

        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    };

    const handleTrainerSelect = (
        trainer: Trainer
    ) => {
        setSelectedTrainer(trainer);
        setSelectedSlot(undefined);
        setError("");
    };

    const handleDateChange = (
        value: string
    ) => {
        setSelectedDate(value);
        setSelectedSlot(undefined);
        setError("");
    };

    const handleSubmit = () => {
        setError("");

        if (!selectedTrainer) {
            setError("Please select a trainer.");
            return;
        }

        if (!selectedDate) {
            setError("Please select a booking date.");
            return;
        }

        if (!selectedSlot) {
            setError("Please select a time slot.");
            return;
        }

        try {
            createBooking({
                trainerId: selectedTrainer.id,
                bookingDate: selectedDate,
                startTime: selectedSlot.startTime,
                endTime: selectedSlot.endTime,
                notes,
            });

            setSuccess(true);

            setSelectedSlot(undefined);
            setNotes("");
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to create booking."
            );
        }
    };

    if (success) {
        return (
            <div className="mx-auto max-w-2xl">
                <Card className="p-8 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50">
                        <CheckCircle2 className="h-7 w-7 text-emerald-600" />
                    </div>

                    <h1 className="mt-4 text-2xl font-bold text-gray-900">
                        Booking Request Submitted
                    </h1>

                    <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
                        Your trainer booking request has been
                        submitted successfully. It is currently
                        pending confirmation.
                    </p>

                    <div className="mt-6 flex justify-center gap-3">
                        {onBack && (
                            <Button
                                variant="secondary"
                                onClick={onBack}
                            >
                                Back to Bookings
                            </Button>
                        )}

                        <Button
                            variant="primary"
                            onClick={() => {
                                setSuccess(false);
                                onBookingCreated?.();
                            }}
                        >
                            Book Another Session
                        </Button>
                    </div>
                </Card>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-start gap-3">
                {onBack && (
                    <Button
                        variant="secondary"
                        size="sm"
                        onClick={onBack}
                    >
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back
                    </Button>
                )}

                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        Book a Trainer
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Choose a trainer, date, and available
                        time slot for your session.
                    </p>
                </div>
            </div>

            {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                </div>
            )}

            <section>
                <div className="mb-4">
                    <h2 className="text-lg font-semibold text-gray-900">
                        1. Choose a Trainer
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Select the trainer you'd like to work with.
                    </p>
                </div>

                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {trainers
                        .filter(
                            (trainer) =>
                                trainer.status === "Active"
                        )
                        .map((trainer) => (
                            <div
                                key={trainer.id}
                                className={
                                    selectedTrainer?.id ===
                                        trainer.id
                                        ? "rounded-2xl ring-2 ring-emerald-500"
                                        : ""
                                }
                            >
                                <TrainerCard
                                    trainer={trainer}
                                    onBook={
                                        handleTrainerSelect
                                    }
                                />
                            </div>
                        ))}
                </div>
            </section>

            <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
                <div className="space-y-6">
                    <Card className="p-5">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50">
                                <CalendarDays className="h-5 w-5 text-emerald-600" />
                            </div>

                            <div>
                                <h2 className="font-semibold text-gray-900">
                                    2. Choose a Date
                                </h2>

                                <p className="text-sm text-gray-500">
                                    Select your preferred session date.
                                </p>
                            </div>
                        </div>

                        <div className="mt-5 max-w-sm">
                            <Input
                                type="date"
                                value={selectedDate}
                                min={getTodayDate()}
                                onChange={(event) =>
                                    handleDateChange(
                                        event.target.value
                                    )
                                }
                            />
                        </div>
                    </Card>

                    <Card className="p-5">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50">
                                <UserRound className="h-5 w-5 text-emerald-600" />
                            </div>

                            <div>
                                <h2 className="font-semibold text-gray-900">
                                    3. Choose a Time
                                </h2>

                                <p className="text-sm text-gray-500">
                                    Select from the trainer's available
                                    slots.
                                </p>
                            </div>
                        </div>

                        <div className="mt-5">
                            {!selectedTrainer ||
                                !selectedDate ? (
                                <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-6 text-center text-sm text-gray-500">
                                    Select a trainer and date to
                                    see available time slots.
                                </div>
                            ) : (
                                <TimeSlotSelector
                                    slots={availableSlots}
                                    selectedSlot={
                                        selectedSlot
                                    }
                                    onSelect={
                                        setSelectedSlot
                                    }
                                />
                            )}
                        </div>
                    </Card>

                    <Card className="p-5">
                        <h2 className="font-semibold text-gray-900">
                            4. Additional Notes
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            Let your trainer know anything important
                            about this session.
                        </p>

                        <div className="mt-4">
                            <Textarea
                                value={notes}
                                onChange={(event) =>
                                    setNotes(
                                        event.target.value
                                    )
                                }
                                placeholder="Example: I want to focus on strength training..."
                                rows={4}
                            />
                        </div>
                    </Card>
                </div>

                <div>
                    <div className="lg:sticky lg:top-6">
                        <BookingSummary
                            trainer={selectedTrainer}
                            date={selectedDate}
                            slot={selectedSlot}
                        />

                        <Button
                            variant="primary"
                            className="mt-4 w-full"
                            disabled={
                                !selectedTrainer ||
                                !selectedDate ||
                                !selectedSlot
                            }
                            onClick={handleSubmit}
                        >
                            <CheckCircle2 className="mr-2 h-4 w-4" />
                            Confirm Booking
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}