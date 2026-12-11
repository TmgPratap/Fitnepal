import { useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, Save } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";

import { Button, useToast } from "../../UI";
import { useAttendance } from "./Provider/AttendanceProvider";
import type {
    Attendance,
    AttendanceFormData,
    AttendanceStatus,
} from "./attendanceTypes";

const getToday = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
};

const initialForm: AttendanceFormData = {
    memberId: "",
    memberName: "",
    membershipId: "",
    date: getToday(),
    checkIn: "",
    checkOut: "",
    status: "Present",
    notes: "",
};

export default function AttendanceForm() {
    const navigate = useNavigate();
    const { attendanceId } = useParams();

    const isEditing = Boolean(attendanceId);

    const {
        getAttendance,
        addAttendance,
        updateAttendance,
    } = useAttendance();

    const { showToast } = useToast();

    const existingRecord = attendanceId
        ? getAttendance(attendanceId)
        : undefined;

    const [form, setForm] = useState<AttendanceFormData>(initialForm);

    useEffect(() => {
        if (existingRecord) {
            setForm({
                memberId: existingRecord.memberId,
                memberName: existingRecord.memberName,
                membershipId: existingRecord.membershipId,
                date: existingRecord.date,
                checkIn: existingRecord.checkIn,
                checkOut: existingRecord.checkOut,
                status: existingRecord.status,
                notes: existingRecord.notes ?? "",
            });
        }
    }, [existingRecord]);

    const handleChange = (
        field: keyof AttendanceFormData,
        value: string
    ) => {
        setForm((previous) => ({
            ...previous,
            [field]: value,
        }));
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (isEditing && !existingRecord) {
            showToast({
                title: "Record not found",
                message: "The attendance record could not be found.",
                variant: "error",
            });
            return;
        }

        const record: Attendance = {
            ...form,
            id: existingRecord?.id ?? `ATT${Date.now()}`,
            status: form.status as AttendanceStatus,
        };

        if (isEditing) {
            updateAttendance(record);

            showToast({
                title: "Attendance updated",
                message: `${form.memberName}'s attendance has been updated.`,
                variant: "success",
            });

            navigate(`/admin/attendance/${record.id}`);
        } else {
            addAttendance(record);

            showToast({
                title: "Attendance recorded",
                message: `${form.memberName}'s attendance has been recorded.`,
                variant: "success",
            });

            navigate("/admin/attendance");
        }
    };

    return (
        <div className="mx-auto max-w-3xl space-y-6">
            <div className="flex items-center gap-3">
                <Link
                    to="/admin/attendance"
                    className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50"
                >
                    <ArrowLeft size={19} />
                </Link>

                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        {isEditing ? "Edit Attendance" : "Record Attendance"}
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        {isEditing
                            ? "Update the member's attendance information."
                            : "Enter member details to create an attendance record."}
                    </p>
                </div>
            </div>

            <form
                onSubmit={handleSubmit}
                className="space-y-6 rounded-xl border border-gray-200 bg-white p-6"
            >
                <div>
                    <h2 className="text-base font-semibold text-gray-900">
                        Member Information
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Provide the member's identification details.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            Member Name *
                        </label>
                        <input
                            required
                            value={form.memberName}
                            onChange={(e) =>
                                handleChange("memberName", e.target.value)
                            }
                            placeholder="Enter member name"
                            className="h-10 w-full rounded-lg border border-gray-200 px-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                        />
                    </div>

                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            Member ID *
                        </label>
                        <input
                            required
                            value={form.memberId}
                            onChange={(e) =>
                                handleChange("memberId", e.target.value)
                            }
                            placeholder="e.g. FT1001"
                            className="h-10 w-full rounded-lg border border-gray-200 px-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                        />
                    </div>

                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            Membership ID *
                        </label>
                        <input
                            required
                            value={form.membershipId}
                            onChange={(e) =>
                                handleChange("membershipId", e.target.value)
                            }
                            placeholder="e.g. MEM001"
                            className="h-10 w-full rounded-lg border border-gray-200 px-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                        />
                    </div>

                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            Attendance Date *
                        </label>
                        <input
                            required
                            type="date"
                            value={form.date}
                            onChange={(e) =>
                                handleChange("date", e.target.value)
                            }
                            className="h-10 w-full rounded-lg border border-gray-200 px-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                        />
                    </div>
                </div>

                <div className="border-t border-gray-100 pt-5">
                    <h2 className="text-base font-semibold text-gray-900">
                        Attendance Information
                    </h2>

                    <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                Check-in Time
                            </label>
                            <input
                                type="time"
                                value={form.checkIn}
                                onChange={(e) =>
                                    handleChange("checkIn", e.target.value)
                                }
                                className="h-10 w-full rounded-lg border border-gray-200 px-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                            />
                        </div>

                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                Check-out Time
                            </label>
                            <input
                                type="time"
                                value={form.checkOut}
                                onChange={(e) =>
                                    handleChange("checkOut", e.target.value)
                                }
                                className="h-10 w-full rounded-lg border border-gray-200 px-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                            />
                        </div>

                        <div className="sm:col-span-2">
                            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                Attendance Status *
                            </label>
                            <select
                                required
                                value={form.status}
                                onChange={(e) =>
                                    handleChange("status", e.target.value)
                                }
                                className="h-10 w-full rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none focus:border-emerald-500"
                            >
                                <option value="Present">Present</option>
                                <option value="Late">Late</option>
                                <option value="Absent">Absent</option>
                            </select>
                        </div>

                        <div className="sm:col-span-2">
                            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                Notes
                            </label>
                            <textarea
                                rows={3}
                                value={form.notes}
                                onChange={(e) =>
                                    handleChange("notes", e.target.value)
                                }
                                placeholder="Add any additional notes..."
                                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                            />
                        </div>
                    </div>
                </div>

                <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => navigate("/admin/attendance")}
                    >
                        Cancel
                    </Button>

                    <Button type="submit">
                        <Save size={16} />
                        {isEditing ? "Save Changes" : "Record Attendance"}
                    </Button>
                </div>
            </form>
        </div>
    );
}