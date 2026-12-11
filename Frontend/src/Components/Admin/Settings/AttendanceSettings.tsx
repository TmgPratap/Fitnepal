import { ClipboardCheck } from "lucide-react";

import SettingsSection from "./SettingsSection";
import { useSettings } from "./Provider/SettingsProvider";

export default function AttendanceSettings() {
    const { settings, updateSettings } = useSettings();

    const attendance = settings.attendance;

    return (
        <div className="space-y-6">
            <SettingsSection
                title="Attendance Configuration"
                description="Configure member check-in and check-out behavior."
            >
                <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                        <ClipboardCheck size={22} />
                    </div>

                    <div>
                        <h3 className="font-medium text-gray-900">
                            Attendance Rules
                        </h3>
                        <p className="text-sm text-gray-500">
                            Manage attendance tracking preferences
                        </p>
                    </div>
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                        Late Attendance Threshold (Minutes)
                    </label>

                    <input
                        type="number"
                        min={0}
                        value={attendance.lateThresholdMinutes}
                        onChange={(e) =>
                            updateSettings("attendance", {
                                lateThresholdMinutes: Math.max(0, Number(e.target.value)),
                            })
                        }
                        className="w-full max-w-sm rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                    />

                    <p className="mt-1 text-xs text-gray-500">
                        Number of minutes after the scheduled time before attendance is
                        considered late.
                    </p>
                </div>

                <div className="space-y-4 border-t border-gray-100 pt-5">
                    <label className="flex cursor-pointer items-start justify-between gap-4">
                        <div>
                            <p className="text-sm font-medium text-gray-800">
                                Allow Member Check-In
                            </p>
                            <p className="mt-1 text-xs text-gray-500">
                                Allow members to record their gym entry.
                            </p>
                        </div>

                        <input
                            type="checkbox"
                            checked={attendance.allowCheckIn}
                            onChange={(e) =>
                                updateSettings("attendance", {
                                    allowCheckIn: e.target.checked,
                                })
                            }
                            className="mt-1 h-4 w-4 accent-emerald-600"
                        />
                    </label>

                    <label className="flex cursor-pointer items-start justify-between gap-4">
                        <div>
                            <p className="text-sm font-medium text-gray-800">
                                Require Check-Out
                            </p>
                            <p className="mt-1 text-xs text-gray-500">
                                Require a check-out record when a member leaves.
                            </p>
                        </div>

                        <input
                            type="checkbox"
                            checked={attendance.requireCheckOut}
                            onChange={(e) =>
                                updateSettings("attendance", {
                                    requireCheckOut: e.target.checked,
                                })
                            }
                            className="mt-1 h-4 w-4 accent-emerald-600"
                        />
                    </label>

                    <label className="flex cursor-pointer items-start justify-between gap-4">
                        <div>
                            <p className="text-sm font-medium text-gray-800">
                                Prevent Duplicate Check-In
                            </p>
                            <p className="mt-1 text-xs text-gray-500">
                                Prevent a member from checking in again before checking out.
                            </p>
                        </div>

                        <input
                            type="checkbox"
                            checked={attendance.preventDuplicateCheckIn}
                            onChange={(e) =>
                                updateSettings("attendance", {
                                    preventDuplicateCheckIn: e.target.checked,
                                })
                            }
                            className="mt-1 h-4 w-4 accent-emerald-600"
                        />
                    </label>

                    <label className="flex cursor-pointer items-start justify-between gap-4">
                        <div>
                            <p className="text-sm font-medium text-gray-800">
                                Allow Trainer Attendance
                            </p>
                            <p className="mt-1 text-xs text-gray-500">
                                Allow trainers to record their attendance.
                            </p>
                        </div>

                        <input
                            type="checkbox"
                            checked={attendance.allowTrainerCheckIn}
                            onChange={(e) =>
                                updateSettings("attendance", {
                                    allowTrainerCheckIn: e.target.checked,
                                })
                            }
                            className="mt-1 h-4 w-4 accent-emerald-600"
                        />
                    </label>
                </div>
            </SettingsSection>
        </div>
    );
}