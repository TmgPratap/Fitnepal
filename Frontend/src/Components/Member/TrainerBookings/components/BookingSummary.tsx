import {
    CalendarDays,
    CheckCircle2,
    Clock3,
    UserRound,
} from "lucide-react";

import { Card } from "../../../UI";

import type { Trainer, AvailableSlot } from "../types";

interface BookingSummaryProps {
    trainer?: Trainer;
    date: string;
    slot?: AvailableSlot;
}

function formatDate(date: string) {
    if (!date) {
        return "-";
    }

    return new Date(
        `${date}T00:00:00`
    ).toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
    });
}

function formatTime(time?: string) {
    if (!time) {
        return "-";
    }

    const [hours, minutes] = time
        .split(":")
        .map(Number);

    const date = new Date();

    date.setHours(hours, minutes, 0, 0);

    return date.toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit",
    });
}

export default function BookingSummary({
    trainer,
    date,
    slot,
}: BookingSummaryProps) {
    return (
        <Card className="overflow-hidden">
            <div className="border-b border-gray-100 bg-gray-50 px-5 py-4">
                <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600" />

                    <h3 className="font-semibold text-gray-900">
                        Booking Summary
                    </h3>
                </div>
            </div>

            <div className="space-y-4 p-5">
                <div className="flex items-center gap-3">
                    <UserRound className="h-5 w-5 text-emerald-600" />

                    <div>
                        <p className="text-xs text-gray-500">
                            Trainer
                        </p>

                        <p className="font-medium text-gray-900">
                            {trainer?.name ?? "Not selected"}
                        </p>

                        {trainer && (
                            <p className="text-sm text-gray-500">
                                {trainer.specialization}
                            </p>
                        )}
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <CalendarDays className="h-5 w-5 text-emerald-600" />

                    <div>
                        <p className="text-xs text-gray-500">
                            Date
                        </p>

                        <p className="font-medium text-gray-900">
                            {formatDate(date)}
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <Clock3 className="h-5 w-5 text-emerald-600" />

                    <div>
                        <p className="text-xs text-gray-500">
                            Time
                        </p>

                        <p className="font-medium text-gray-900">
                            {slot
                                ? `${formatTime(
                                    slot.startTime
                                )} - ${formatTime(
                                    slot.endTime
                                )}`
                                : "Not selected"}
                        </p>
                    </div>
                </div>
            </div>
        </Card>
    );
}