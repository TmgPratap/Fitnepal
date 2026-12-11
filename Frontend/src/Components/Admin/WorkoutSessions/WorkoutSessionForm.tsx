import { useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, CalendarDays, Clock3 } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

import { useWorkoutSessions } from "./Provider/WorkoutSessionsProvider";
import { useToast } from "../../UI";

import type {
    WorkoutSessionFormData,
    WorkoutSessionStatus,
} from "./workoutSessionTypes";

const getToday = () => {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
};

const emptyForm: WorkoutSessionFormData = {
    title: "",
    date: getToday(),
    startTime: "06:00",
    durationMinutes: 60,
    trainerName: "",
    location: "",
    capacity: 15,
    enrolled: 0,
    status: "Scheduled",
    description: "",
};

const inputClass =
    "mt-1.5 h-10 w-full rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-800 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10";

const labelClass = "text-sm font-medium text-gray-700";

export default function WorkoutSessionForm() {
    const navigate = useNavigate();
    const { sessionId } = useParams();

    const { addSession, updateSession, getSession } =
        useWorkoutSessions();

    const { showToast } = useToast();

    const isEditing = Boolean(sessionId);

    const [form, setForm] =
        useState<WorkoutSessionFormData>(emptyForm);

    const [errors, setErrors] = useState<Record<string, string>>({});

    useEffect(() => {
        if (!sessionId) {
            setForm(emptyForm);
            return;
        }

        const existingSession = getSession(sessionId);

        if (existingSession) {
            setForm({
                title: existingSession.title,
                date: existingSession.date,
                startTime: existingSession.startTime,
                durationMinutes: existingSession.durationMinutes,
                trainerName: existingSession.trainerName,
                location: existingSession.location,
                capacity: existingSession.capacity,
                enrolled: existingSession.enrolled,
                status: existingSession.status,
                description: existingSession.description,
            });
        }
    }, [sessionId, getSession]);

    const updateField = <K extends keyof WorkoutSessionFormData>(
        field: K,
        value: WorkoutSessionFormData[K]
    ) => {
        setForm((previous) => ({
            ...previous,
            [field]: value,
        }));

        setErrors((previous) => ({
            ...previous,
            [field]: "",
        }));
    };

    const validate = () => {
        const newErrors: Record<string, string> = {};

        if (!form.title.trim()) {
            newErrors.title = "Session title is required.";
        }

        if (!form.date) {
            newErrors.date = "Please select a session date.";
        }

        if (!form.startTime) {
            newErrors.startTime = "Please select a start time.";
        }

        if (!form.trainerName.trim()) {
            newErrors.trainerName = "Trainer name is required.";
        }

        if (!form.location.trim()) {
            newErrors.location = "Location is required.";
        }

        if (form.durationMinutes <= 0) {
            newErrors.durationMinutes = "Duration must be greater than zero.";
        }

        if (form.capacity <= 0) {
            newErrors.capacity = "Capacity must be greater than zero.";
        }

        if (form.enrolled < 0 || form.enrolled > form.capacity) {
            newErrors.enrolled =
                "Enrollment must be between zero and session capacity.";
        }

        if (
            form.status === "Completed" &&
            form.date > getToday()
        ) {
            newErrors.status =
                "A future session cannot be marked as completed.";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!validate()) return;

        if (isEditing && sessionId) {
            const existingSession = getSession(sessionId);

            if (!existingSession) {
                showToast({
                    title: "Session not found",
                    message: "The session could not be found.",
                    variant: "error",
                });
                return;
            }

            updateSession({
                ...form,
                id: sessionId,
                createdAt: existingSession.createdAt,
            });

            showToast({
                title: "Session updated",
                message: `${form.title} has been updated successfully.`,
                variant: "success",
            });
        } else {
            addSession(form);

            showToast({
                title: "Session scheduled",
                message: `${form.title} has been scheduled successfully.`,
                variant: "success",
            });
        }

        navigate("/admin/workout-sessions");
    };

    const handleCancel = () => {
        navigate("/admin/workout-sessions");
    };

    const errorMessage = (field: string) =>
        errors[field] ? (
            <p className="mt-1 text-xs text-red-600">{errors[field]}</p>
        ) : null;

    return (
        <div className="mx-auto max-w-4xl space-y-6">
            <div>
                <button
                    type="button"
                    onClick={handleCancel}
                    className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900"
                >
                    <ArrowLeft size={17} />
                    Back to Workout Sessions
                </button>

                <h1 className="text-2xl font-bold text-gray-900">
                    {isEditing ? "Edit Workout Session" : "Schedule Workout Session"}
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                    {isEditing
                        ? "Update the details of your training session."
                        : "Add a new training session to your gym schedule."}
                </p>
            </div>

            <form
                onSubmit={handleSubmit}
                className="overflow-hidden rounded-xl border border-gray-200 bg-white"
            >
                <div className="border-b border-gray-100 p-5 sm:p-6">
                    <h2 className="font-semibold text-gray-900">
                        Session Information
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Enter the basic information for this session.
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div className="sm:col-span-2">
                            <label className={labelClass}>
                                Session Title *
                            </label>
                            <input
                                value={form.title}
                                onChange={(e) =>
                                    updateField("title", e.target.value)
                                }
                                placeholder="e.g. Morning Strength Training"
                                className={inputClass}
                            />
                            {errorMessage("title")}
                        </div>

                        <div>
                            <label className={labelClass}>Trainer Name *</label>
                            <input
                                value={form.trainerName}
                                onChange={(e) =>
                                    updateField("trainerName", e.target.value)
                                }
                                placeholder="Enter trainer name"
                                className={inputClass}
                            />
                            {errorMessage("trainerName")}
                        </div>

                        <div>
                            <label className={labelClass}>Location *</label>
                            <input
                                value={form.location}
                                onChange={(e) =>
                                    updateField("location", e.target.value)
                                }
                                placeholder="e.g. Main Training Area"
                                className={inputClass}
                            />
                            {errorMessage("location")}
                        </div>

                        <div className="sm:col-span-2">
                            <label className={labelClass}>Description</label>
                            <textarea
                                rows={3}
                                value={form.description}
                                onChange={(e) =>
                                    updateField("description", e.target.value)
                                }
                                placeholder="Describe the workout session..."
                                className="mt-1.5 w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10"
                            />
                        </div>
                    </div>
                </div>

                <div className="border-b border-gray-100 p-5 sm:p-6">
                    <div className="flex items-center gap-2">
                        <CalendarDays size={19} className="text-emerald-600" />
                        <h2 className="font-semibold text-gray-900">
                            Schedule Details
                        </h2>
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                            <label className={labelClass}>Session Date *</label>
                            <input
                                type="date"
                                value={form.date}
                                onChange={(e) =>
                                    updateField("date", e.target.value)
                                }
                                className={inputClass}
                            />
                            {errorMessage("date")}
                        </div>

                        <div>
                            <label className={labelClass}>Start Time *</label>
                            <div className="relative">
                                <Clock3
                                    size={16}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                />
                                <input
                                    type="time"
                                    value={form.startTime}
                                    onChange={(e) =>
                                        updateField("startTime", e.target.value)
                                    }
                                    className={`${inputClass} pl-9`}
                                />
                            </div>
                            {errorMessage("startTime")}
                        </div>

                        <div>
                            <label className={labelClass}>
                                Duration (minutes) *
                            </label>
                            <input
                                type="number"
                                min={1}
                                value={form.durationMinutes}
                                onChange={(e) =>
                                    updateField(
                                        "durationMinutes",
                                        Number(e.target.value)
                                    )
                                }
                                className={inputClass}
                            />
                            {errorMessage("durationMinutes")}
                        </div>

                        <div>
                            <label className={labelClass}>Session Status</label>
                            <select
                                value={form.status}
                                onChange={(e) =>
                                    updateField(
                                        "status",
                                        e.target.value as WorkoutSessionStatus
                                    )
                                }
                                className={inputClass}
                            >
                                <option value="Scheduled">Scheduled</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Completed">Completed</option>
                                <option value="Cancelled">Cancelled</option>
                            </select>
                            {errorMessage("status")}
                        </div>
                    </div>
                </div>

                <div className="p-5 sm:p-6">
                    <h2 className="font-semibold text-gray-900">
                        Enrollment
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Set the number of available places and current enrollment.
                    </p>

                    <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                            <label className={labelClass}>
                                Maximum Capacity *
                            </label>
                            <input
                                type="number"
                                min={1}
                                value={form.capacity}
                                onChange={(e) =>
                                    updateField("capacity", Number(e.target.value))
                                }
                                className={inputClass}
                            />
                            {errorMessage("capacity")}
                        </div>

                        <div>
                            <label className={labelClass}>
                                Enrolled Participants
                            </label>
                            <input
                                type="number"
                                min={0}
                                value={form.enrolled}
                                onChange={(e) =>
                                    updateField("enrolled", Number(e.target.value))
                                }
                                className={inputClass}
                            />
                            {errorMessage("enrolled")}
                        </div>
                    </div>
                </div>

                <div className="flex flex-col-reverse gap-3 border-t border-gray-100 bg-gray-50/70 px-5 py-4 sm:flex-row sm:justify-end sm:px-6">
                    <button
                        type="button"
                        onClick={handleCancel}
                        className="h-10 rounded-lg border border-gray-200 bg-white px-5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="h-10 rounded-lg bg-emerald-600 px-5 text-sm font-medium text-white hover:bg-emerald-700"
                    >
                        {isEditing ? "Save Changes" : "Schedule Session"}
                    </button>
                </div>
            </form>
        </div>
    );
}