
import {
    ArrowLeft,
    Plus,
    Trash2,
} from "lucide-react";
import {
    useEffect,
    useState,
    type FormEvent,
} from "react";
import {
    useNavigate,
    useParams,
} from "react-router-dom";

import {
    Button,
    Input,
    Select,
    Textarea,
    useToast,
} from "../../UI";

import type {
    TrainerGender,
    TrainerSpecialization,
    TrainerStatus,
} from "./trainerTypes";

import type { TrainerPayload } from "./Services/trainerApi";
import { useTrainers } from "./Provider/TrainersProvider";
import { getApiErrorMessage } from "../../../Services/api/getApiErrorMessage";

interface FormData {
    name: string;
    email: string;
    phone: string;
    password: string;
    gender: TrainerGender;
    dateOfBirth: string;
    specialization: TrainerSpecialization;
    experience: string;
    certifications: string[];
    status: TrainerStatus;
    bio: string;
}

const initialForm: FormData = {
    name: "",
    email: "",
    phone: "",
    password: "",
    gender: "",
    dateOfBirth: "",
    specialization: "General Fitness",
    experience: "",
    certifications: [""],
    status: "Active",
    bio: "",
};

const specializationOptions = [
    { label: "Strength Training", value: "Strength Training" },
    { label: "Weight Loss", value: "Weight Loss" },
    { label: "Muscle Building", value: "Muscle Building" },
    { label: "Cardio", value: "Cardio" },
    { label: "Yoga", value: "Yoga" },
    { label: "CrossFit", value: "CrossFit" },
    { label: "General Fitness", value: "General Fitness" },
];

export default function TrainerForm() {
    const navigate = useNavigate();
    const { trainerId } = useParams();
    const { showToast } = useToast();

    const {
        getTrainer,
        addTrainer,
        updateTrainer,
        isLoading,
    } = useTrainers();

    const existingTrainer = trainerId
        ? getTrainer(trainerId)
        : undefined;

    const isEditing = Boolean(trainerId);

    const [form, setForm] = useState<FormData>(initialForm);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (!existingTrainer) return;

        setForm({
            name: existingTrainer.name,
            email: existingTrainer.email,
            phone: existingTrainer.phone,
            password: "",
            gender: existingTrainer.gender,
            dateOfBirth: existingTrainer.dateOfBirth,
            specialization: existingTrainer.specialization,
            experience: String(existingTrainer.experience),
            certifications: existingTrainer.certifications.length
                ? existingTrainer.certifications
                : [""],
            status: existingTrainer.status,
            bio: existingTrainer.bio ?? "",
        });
    }, [existingTrainer]);

    const updateField = <K extends keyof FormData>(
        field: K,
        value: FormData[K]
    ) => {
        setForm((current) => ({
            ...current,
            [field]: value,
        }));

        setErrors((current) => ({
            ...current,
            [field]: "",
        }));
    };

    const updateCertification = (
        index: number,
        value: string
    ) => {
        setForm((current) => {
            const certifications = [...current.certifications];
            certifications[index] = value;

            return {
                ...current,
                certifications,
            };
        });
    };

    const addCertification = () => {
        setForm((current) => ({
            ...current,
            certifications: [
                ...current.certifications,
                "",
            ],
        }));
    };

    const removeCertification = (index: number) => {
        setForm((current) => {
            const certifications = current.certifications.filter(
                (_, itemIndex) => itemIndex !== index
            );

            return {
                ...current,
                certifications: certifications.length
                    ? certifications
                    : [""],
            };
        });
    };

    const validate = () => {
        const nextErrors: Record<string, string> = {};

        if (!form.name.trim()) {
            nextErrors.name = "Trainer name is required.";
        }

        if (!form.email.trim()) {
            nextErrors.email = "Email address is required.";
        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
        ) {
            nextErrors.email = "Enter a valid email address.";
        }

        if (!form.phone.trim()) {
            nextErrors.phone = "Phone number is required.";
        }

        if (!isEditing && !form.password.trim()) {
            nextErrors.password = "Password is required.";
        } else if (
            form.password.trim() &&
            form.password.trim().length < 8
        ) {
            nextErrors.password =
                "Password must contain at least 8 characters.";
        }

        if (
            form.experience.trim() === "" ||
            !Number.isInteger(Number(form.experience)) ||
            Number(form.experience) < 0
        ) {
            nextErrors.experience =
                "Enter a valid experience in whole years.";
        }

        setErrors(nextErrors);

        return Object.keys(nextErrors).length === 0;
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (isSubmitting) return;

        if (!validate()) {
            showToast({
                title: "Invalid trainer information",
                message: "Please check the highlighted fields.",
                variant: "error",
            });
            return;
        }

        const trainerPayload: TrainerPayload = {
            name: form.name.trim(),
            email: form.email.trim(),
            phone: form.phone.trim(),
            gender: form.gender,
            dateOfBirth: form.dateOfBirth,
            specialization: form.specialization,
            experience: Number(form.experience),
            certifications: form.certifications
                .map((item) => item.trim())
                .filter(Boolean),
            status: form.status,
            bio: form.bio.trim(),
        };

        setIsSubmitting(true);

        try {
            if (isEditing && existingTrainer) {
                await updateTrainer(
                    {
                        ...existingTrainer,
                        ...trainerPayload,
                    },
                    form.password.trim() || undefined
                );

                showToast({
                    title: "Trainer updated",
                    message: `${form.name} has been updated successfully.`,
                    variant: "success",
                });

                navigate(`/admin/trainers/${trainerId}`);
            } else {
                await addTrainer({
                    ...trainerPayload,
                    password: form.password.trim(),
                });

                showToast({
                    title: "Trainer created",
                    message: `${form.name} has been added successfully.`,
                    variant: "success",
                });

                navigate("/admin/trainers");
            }
        } catch (error) {
            showToast({
                title: isEditing
                    ? "Unable to update trainer"
                    : "Unable to create trainer",
                message: getApiErrorMessage(error),
                variant: "error",
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isEditing && isLoading) {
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

    if (isEditing && !existingTrainer) {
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
                        The trainer you're trying to edit does not exist.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-5xl space-y-6">
            <div className="flex items-center gap-3">
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate("/admin/trainers")}
                    leftIcon={<ArrowLeft size={17} />}
                >
                    Back
                </Button>

                <div>
                    <h1 className="text-2xl font-semibold text-gray-900">
                        {isEditing ? "Edit Trainer" : "Add Trainer"}
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        {isEditing
                            ? "Update trainer information and professional details."
                            : "Add a new trainer to your FitTrack team."}
                    </p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Information */}
                <section className="rounded-xl border border-gray-200 bg-white p-6">
                    <div className="mb-5">
                        <h2 className="text-base font-semibold text-gray-900">
                            Personal Information
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            Basic information about the trainer.
                        </p>
                    </div>

                    <div className="grid gap-5 md:grid-cols-2">
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                Full Name
                            </label>

                            <Input
                                value={form.name}
                                onChange={(event) =>
                                    updateField("name", event.target.value)
                                }
                                placeholder="Enter trainer name"
                            />

                            {errors.name && (
                                <p className="mt-1 text-xs text-red-600">
                                    {errors.name}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                Email
                            </label>

                            <Input
                                type="email"
                                value={form.email}
                                onChange={(event) =>
                                    updateField("email", event.target.value)
                                }
                                placeholder="trainer@example.com"
                            />

                            {errors.email && (
                                <p className="mt-1 text-xs text-red-600">
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                Phone
                            </label>

                            <Input
                                value={form.phone}
                                onChange={(event) =>
                                    updateField("phone", event.target.value)
                                }
                                placeholder="98XXXXXXXX"
                            />

                            {errors.phone && (
                                <p className="mt-1 text-xs text-red-600">
                                    {errors.phone}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                Gender
                            </label>

                            <Select
                                value={form.gender}
                                onChange={(event) =>
                                    updateField(
                                        "gender",
                                        event.target.value as TrainerGender
                                    )
                                }
                                options={[
                                    { label: "Select gender", value: "" },
                                    { label: "Male", value: "Male" },
                                    { label: "Female", value: "Female" },
                                    { label: "Other", value: "Other" },
                                ]}
                            />
                        </div>

                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                Date of Birth
                            </label>

                            <Input
                                type="date"
                                value={form.dateOfBirth}
                                onChange={(event) =>
                                    updateField(
                                        "dateOfBirth",
                                        event.target.value
                                    )
                                }
                            />
                        </div>

                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                {isEditing ? "Change Password" : "Password"}
                            </label>

                            <Input
                                type="password"
                                value={form.password}
                                onChange={(event) =>
                                    updateField("password", event.target.value)
                                }
                                placeholder={
                                    isEditing
                                        ? "Leave blank to keep current password"
                                        : "Enter account password"
                                }
                            />

                            {errors.password && (
                                <p className="mt-1 text-xs text-red-600">
                                    {errors.password}
                                </p>
                            )}

                            <p className="mt-1 text-xs text-gray-500">
                                {isEditing
                                    ? "Only enter a password if you want to change it."
                                    : "Minimum 8 characters."}
                            </p>
                        </div>
                    </div>
                </section>

                {/* Professional Information */}
                <section className="rounded-xl border border-gray-200 bg-white p-6">
                    <div className="mb-5">
                        <h2 className="text-base font-semibold text-gray-900">
                            Professional Information
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            Trainer specialization and professional experience.
                        </p>
                    </div>

                    <div className="grid gap-5 md:grid-cols-2">
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                Specialization
                            </label>

                            <Select
                                value={form.specialization}
                                onChange={(event) =>
                                    updateField(
                                        "specialization",
                                        event.target.value as TrainerSpecialization
                                    )
                                }
                                options={specializationOptions}
                            />
                        </div>

                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                Experience (Years)
                            </label>

                            <Input
                                type="number"
                                min="0"
                                step="1"
                                value={form.experience}
                                onChange={(event) =>
                                    updateField(
                                        "experience",
                                        event.target.value
                                    )
                                }
                                placeholder="e.g. 5"
                            />

                            {errors.experience && (
                                <p className="mt-1 text-xs text-red-600">
                                    {errors.experience}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                Status
                            </label>

                            <Select
                                value={form.status}
                                onChange={(event) =>
                                    updateField(
                                        "status",
                                        event.target.value as TrainerStatus
                                    )
                                }
                                options={[
                                    { label: "Active", value: "Active" },
                                    { label: "Inactive", value: "Inactive" },
                                ]}
                            />
                        </div>

                        {isEditing && existingTrainer && (
                            <>
                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        Joining Date
                                    </label>

                                    <Input
                                        type="date"
                                        value={existingTrainer.joiningDate}
                                        disabled
                                    />
                                </div>

                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        Assigned Members
                                    </label>

                                    <Input
                                        type="number"
                                        value={existingTrainer.assignedMembers}
                                        disabled
                                    />
                                </div>
                            </>
                        )}
                    </div>
                </section>

                {/* Certifications */}
                <section className="rounded-xl border border-gray-200 bg-white p-6">
                    <div className="mb-5 flex items-start justify-between gap-4">
                        <div>
                            <h2 className="text-base font-semibold text-gray-900">
                                Certifications
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                                Add the trainer's certifications.
                            </p>
                        </div>

                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={addCertification}
                            leftIcon={<Plus size={15} />}
                        >
                            Add
                        </Button>
                    </div>

                    <div className="space-y-3">
                        {form.certifications.map((certification, index) => (
                            <div key={index} className="flex gap-2">
                                <Input
                                    value={certification}
                                    onChange={(event) =>
                                        updateCertification(
                                            index,
                                            event.target.value
                                        )
                                    }
                                    placeholder="e.g. Certified Personal Trainer"
                                />

                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    onClick={() =>
                                        removeCertification(index)
                                    }
                                    className="shrink-0 text-red-600 hover:bg-red-50 hover:text-red-700"
                                    leftIcon={<Trash2 size={16} />}
                                />
                            </div>
                        ))}
                    </div>
                </section>

                {/* Trainer Bio */}
                <section className="rounded-xl border border-gray-200 bg-white p-6">
                    <div className="mb-5">
                        <h2 className="text-base font-semibold text-gray-900">
                            Trainer Bio
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            Add a short professional description.
                        </p>
                    </div>

                    <Textarea
                        value={form.bio}
                        onChange={(event) =>
                            updateField("bio", event.target.value)
                        }
                        placeholder="Describe the trainer's experience, expertise, and training approach..."
                        rows={5}
                    />
                </section>

                {/* Actions */}
                <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                    <Button
                        type="button"
                        variant="outline"
                        disabled={isSubmitting}
                        onClick={() => navigate("/admin/trainers")}
                    >
                        Cancel
                    </Button>

                    <Button
                        type="submit"
                        loading={isSubmitting}
                    >
                        {isEditing ? "Update Trainer" : "Create Trainer"}
                    </Button>
                </div>
            </form>
        </div>
    );
}
