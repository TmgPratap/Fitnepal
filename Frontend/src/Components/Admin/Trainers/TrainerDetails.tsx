
import {
    ArrowLeft,
    Award,
    CalendarDays,
    Dumbbell,
    Mail,
    Pencil,
    Phone,
    Users,
} from "lucide-react";

import type { ReactNode } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { Button } from "../../UI/Button";
import TrainerStatusBadge from "./TrainerStatusBadge";
import { useTrainers } from "./Provider/TrainersProvider";

function formatDate(value: string) {
    if (!value) return "Not provided";

    const date = new Date(`${value.slice(0, 10)}T00:00:00`);

    if (Number.isNaN(date.getTime())) return value;

    return date.toLocaleDateString("en-NP", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });
}

export default function TrainerDetails() {
    const navigate = useNavigate();
    const { trainerId } = useParams();

    const {
        getTrainer,
        isLoading,
        error,
        refreshTrainers,
    } = useTrainers();

    const trainer = trainerId
        ? getTrainer(trainerId)
        : undefined;

    // Loading state
    if (isLoading && !trainer) {
        return (
            <div className="flex min-h-64 items-center justify-center">
                <div className="text-center">
                    <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-emerald-600 border-r-transparent" />

                    <p className="mt-3 text-sm text-gray-500">
                        Loading trainer information...
                    </p>
                </div>
            </div>
        );
    }

    // API error state
    if (error && !trainer) {
        return (
            <div className="space-y-5">
                <Button
                    variant="ghost"
                    leftIcon={<ArrowLeft size={17} />}
                    onClick={() => navigate("/admin/trainers")}
                >
                    Back to Trainers
                </Button>

                <div className="rounded-xl border border-red-200 bg-white px-6 py-16 text-center">
                    <h2 className="text-lg font-semibold text-gray-900">
                        Unable to load trainer
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        {error}
                    </p>

                    <Button
                        className="mt-4"
                        variant="outline"
                        loading={isLoading}
                        onClick={() => refreshTrainers()}
                    >
                        Retry
                    </Button>
                </div>
            </div>
        );
    }

    // Not found state
    if (!trainer) {
        return (
            <div className="space-y-5">
                <Button
                    variant="ghost"
                    leftIcon={<ArrowLeft size={17} />}
                    onClick={() => navigate("/admin/trainers")}
                >
                    Back to Trainers
                </Button>

                <div className="rounded-xl border border-gray-200 bg-white px-6 py-16 text-center">
                    <h2 className="text-lg font-semibold text-gray-900">
                        Trainer not found
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        The trainer you're looking for doesn't exist.
                    </p>
                </div>
            </div>
        );
    }

    const initials = trainer.name
        .split(" ")
        .filter(Boolean)
        .map((name) => name[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    return (
        <div className="mx-auto max-w-5xl space-y-6">
            {/* Header Actions */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <Button
                    variant="ghost"
                    onClick={() => navigate("/admin/trainers")}
                    leftIcon={<ArrowLeft size={17} />}
                >
                    Back to Trainers
                </Button>

                <Button
                    onClick={() =>
                        navigate(`/admin/trainers/${trainer.id}/edit`)
                    }
                    leftIcon={<Pencil size={16} />}
                >
                    Edit Trainer
                </Button>
            </div>

            {/* Trainer Profile Header */}
            <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">
                <div className="bg-linear-to-r from-emerald-50 to-white p-6 md:p-8">
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-2xl font-semibold text-emerald-700">
                            {initials || "T"}
                        </div>

                        <div className="flex-1">
                            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                                <h1 className="text-2xl font-semibold text-gray-900">
                                    {trainer.name}
                                </h1>

                                <TrainerStatusBadge
                                    status={trainer.status}
                                />
                            </div>

                            <p className="mt-1 text-sm text-gray-500">
                                {trainer.specialization}
                            </p>

                            <p className="mt-1 text-xs text-gray-400">
                                Trainer ID: {trainer.id}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Information Sections */}
            <div className="grid gap-6 md:grid-cols-2">
                {/* Contact Information */}
                <section className="rounded-xl border border-gray-200 bg-white p-6">
                    <div className="mb-5 flex items-center gap-2">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                            <Mail size={17} />
                        </div>

                        <h2 className="font-semibold text-gray-900">
                            Contact Information
                        </h2>
                    </div>

                    <div className="space-y-4">
                        <DetailRow
                            label="Email"
                            value={trainer.email || "Not provided"}
                        />

                        <DetailRow
                            label="Phone"
                            value={trainer.phone || "Not provided"}
                            icon={<Phone size={15} />}
                        />

                        <DetailRow
                            label="Gender"
                            value={trainer.gender || "Not provided"}
                        />

                        <DetailRow
                            label="Date of Birth"
                            value={formatDate(trainer.dateOfBirth)}
                            icon={<CalendarDays size={15} />}
                        />
                    </div>
                </section>

                {/* Professional Information */}
                <section className="rounded-xl border border-gray-200 bg-white p-6">
                    <div className="mb-5 flex items-center gap-2">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                            <Dumbbell size={17} />
                        </div>

                        <h2 className="font-semibold text-gray-900">
                            Professional Information
                        </h2>
                    </div>

                    <div className="space-y-4">
                        <DetailRow
                            label="Specialization"
                            value={trainer.specialization}
                        />

                        <DetailRow
                            label="Experience"
                            value={`${trainer.experience} ${trainer.experience === 1 ? "year" : "years"
                                }`}
                        />

                        <DetailRow
                            label="Joining Date"
                            value={formatDate(trainer.joiningDate)}
                            icon={<CalendarDays size={15} />}
                        />

                        <DetailRow
                            label="Assigned Members"
                            value={String(trainer.assignedMembers)}
                            icon={<Users size={15} />}
                        />
                    </div>
                </section>
            </div>

            {/* Certifications */}
            <section className="rounded-xl border border-gray-200 bg-white p-6">
                <div className="mb-5 flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                        <Award size={17} />
                    </div>

                    <h2 className="font-semibold text-gray-900">
                        Certifications
                    </h2>
                </div>

                {trainer.certifications.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                        {trainer.certifications.map(
                            (certification, index) => (
                                <span
                                    key={`${certification}-${index}`}
                                    className="rounded-lg border border-emerald-100 bg-emerald-50 px-3 py-2 text-sm text-emerald-700"
                                >
                                    {certification}
                                </span>
                            )
                        )}
                    </div>
                ) : (
                    <p className="text-sm text-gray-500">
                        No certifications added.
                    </p>
                )}
            </section>

            {/* Trainer Bio */}
            <section className="rounded-xl border border-gray-200 bg-white p-6">
                <h2 className="mb-3 font-semibold text-gray-900">
                    About Trainer
                </h2>

                <p className="text-sm leading-6 text-gray-600">
                    {trainer.bio || "No trainer bio has been added."}
                </p>
            </section>

            {/* Summary Cards */}
            <section className="grid gap-4 sm:grid-cols-3">
                <SummaryCard
                    icon={<Dumbbell size={18} />}
                    label="Specialization"
                    value={trainer.specialization}
                />

                <SummaryCard
                    icon={<Users size={18} />}
                    label="Assigned Members"
                    value={String(trainer.assignedMembers)}
                />

                <SummaryCard
                    icon={<CalendarDays size={18} />}
                    label="Experience"
                    value={`${trainer.experience} ${trainer.experience === 1 ? "Year" : "Years"
                        }`}
                />
            </section>
        </div>
    );
}

interface DetailRowProps {
    label: string;
    value: string;
    icon?: ReactNode;
}

function DetailRow({
    label,
    value,
    icon,
}: DetailRowProps) {
    return (
        <div className="flex items-start justify-between gap-4 border-b border-gray-100 pb-3 last:border-0 last:pb-0">
            <span className="flex items-center gap-2 text-sm text-gray-500">
                {icon}
                {label}
            </span>

            <span className="text-right text-sm font-medium text-gray-900">
                {value}
            </span>
        </div>
    );
}

interface SummaryCardProps {
    icon: ReactNode;
    label: string;
    value: string;
}

function SummaryCard({
    icon,
    label,
    value,
}: SummaryCardProps) {
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-5">
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                {icon}
            </div>

            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                {label}
            </p>

            <p className="mt-1 text-sm font-semibold text-gray-900">
                {value}
            </p>
        </div>
    );
}
