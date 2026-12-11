import { Clock3 } from "lucide-react";

import type { AvailableSlot } from "../types";

interface TimeSlotSelectorProps {
    slots: AvailableSlot[];
    selectedSlot?: AvailableSlot;
    onSelect: (slot: AvailableSlot) => void;
}

function formatTime(time: string) {
    const [hours, minutes] = time.split(":").map(Number);

    const date = new Date();

    date.setHours(hours, minutes, 0, 0);

    return date.toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit",
    });
}

export default function TimeSlotSelector({
    slots,
    selectedSlot,
    onSelect,
}: TimeSlotSelectorProps) {
    if (slots.length === 0) {
        return (
            <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-6 text-center">
                <Clock3 className="mx-auto h-8 w-8 text-gray-400" />

                <p className="mt-2 text-sm font-medium text-gray-700">
                    No available time slots
                </p>

                <p className="mt-1 text-xs text-gray-500">
                    Try selecting another date.
                </p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {slots.map((slot) => {
                const selected =
                    selectedSlot?.startTime ===
                    slot.startTime &&
                    selectedSlot?.endTime ===
                    slot.endTime;

                return (
                    <button
                        key={`${slot.startTime}-${slot.endTime}`}
                        type="button"
                        onClick={() => onSelect(slot)}
                        className={`rounded-xl border px-4 py-3 text-sm font-medium transition-all duration-200 ${selected
                                ? "border-emerald-600 bg-emerald-600 text-white shadow-sm"
                                : "border-gray-200 bg-white text-gray-700 hover:border-emerald-300 hover:bg-emerald-50"
                            }`}
                    >
                        {formatTime(slot.startTime)}
                        {" - "}
                        {formatTime(slot.endTime)}
                    </button>
                );
            })}
        </div>
    );
}