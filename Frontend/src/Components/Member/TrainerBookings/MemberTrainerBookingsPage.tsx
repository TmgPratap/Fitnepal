import {
    CalendarDays,
    Clock3,
    Plus,
    UserRound,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import {
    Badge,
    Button,
    Card,
    EmptyState,
} from "../../UI";

import BookingStatusBadge from "./components/BookingStatusBadge";
import { useTrainerBookings } from "./Provider/TrainerBookingsProvider";

interface MemberTrainerBookingsPageProps {
    memberId?: number;
}

export default function MemberTrainerBookingsPage({
    memberId = 1,
}: MemberTrainerBookingsPageProps) {
    const navigate = useNavigate();

    const { getMemberBookings } = useTrainerBookings();

    const bookings = getMemberBookings(memberId);

    const handleBookTrainer = () => {
        navigate("/member/trainer-bookings/book");
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        My Trainer Bookings
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        View and manage your personal trainer sessions.
                    </p>
                </div>

                <Button
                    variant="primary"
                    size="md"
                    onClick={handleBookTrainer}
                >
                    <Plus size={18} />
                    Book a Trainer
                </Button>
            </div>

            {/* Empty State */}
            {bookings.length === 0 ? (
                <Card>
                    <EmptyState
                        title="No trainer bookings"
                        description="You haven't booked a personal trainer session yet."
                        action={
                            <Button
                                variant="primary"
                                size="md"
                                onClick={handleBookTrainer}
                            >
                                <Plus size={18} />
                                Book a Trainer
                            </Button>
                        }
                    />
                </Card>
            ) : (
                /* Booking List */
                <div className="grid gap-4">
                    {bookings.map((booking) => (
                        <Card key={booking.id}>
                            <div className="space-y-5">
                                {/* Top */}
                                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                                    <div className="flex items-start gap-3">
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                                            <UserRound size={21} />
                                        </div>

                                        <div>
                                            <h3 className="font-semibold text-gray-900">
                                                {booking.trainerName}
                                            </h3>

                                            <p className="text-sm text-gray-500">
                                                {booking.trainerSpecialization}
                                            </p>
                                        </div>
                                    </div>

                                    <BookingStatusBadge
                                        status={booking.status}
                                    />
                                </div>

                                {/* Details */}
                                <div className="grid gap-3 border-t border-gray-100 pt-4 sm:grid-cols-2 lg:grid-cols-3">
                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                        <CalendarDays
                                            size={17}
                                            className="text-gray-400"
                                        />

                                        <span>
                                            {new Date(
                                                booking.bookingDate
                                            ).toLocaleDateString("en-NP", {
                                                year: "numeric",
                                                month: "short",
                                                day: "numeric",
                                            })}
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                        <Clock3
                                            size={17}
                                            className="text-gray-400"
                                        />

                                        <span>
                                            {booking.startTime} -{" "}
                                            {booking.endTime}
                                        </span>
                                    </div>

                                    <div>
                                        <Badge variant="info">
                                            Booking #{booking.id}
                                        </Badge>
                                    </div>
                                </div>

                                {/* Notes */}
                                {booking.notes && (
                                    <div className="rounded-lg bg-gray-50 p-3">
                                        <p className="text-xs font-medium text-gray-500">
                                            Notes
                                        </p>

                                        <p className="mt-1 text-sm text-gray-700">
                                            {booking.notes}
                                        </p>
                                    </div>
                                )}
                            </div>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}