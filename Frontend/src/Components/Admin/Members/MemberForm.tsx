
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import type {
    Gender,
    Member,
    MemberStatus,
} from "./memberTypes";

import { useMembers } from "./Provider/MembersProvider";
import { useMembershipPlans } from "../MembershipPlans/Provider/MembershipPlansProvider";

import { Button, useToast } from "../../UI";
import { getApiErrorMessage } from "../../../Services/api/getApiErrorMessage";

type MemberFormValues = Omit<Member, "id">;

const emptyForm: MemberFormValues = {
    name: "",
    email: "",
    phone: "",
    gender: "Male",
    dateOfBirth: "",
    address: "",
    plan: "",
    planId: "",
    status: "Active",
    joinDate: new Date().toISOString().slice(0, 10),
    expiryDate: "",
    emergencyContact: "",
    notes: "",
};

function calculateExpiryDate(
    joinDate: string,
    duration: number
): string {
    if (!joinDate || !duration) return "";

    const date = new Date(`${joinDate}T00:00:00`);

    if (Number.isNaN(date.getTime())) return "";

    date.setDate(date.getDate() + duration);

    return [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0"),
    ].join("-");
}

export default function MemberForm() {
    const { memberId } = useParams();
    const navigate = useNavigate();
    const { showToast } = useToast();

    const {
        isLoading: membersLoading,
        addMember,
        updateMember,
        getMember,
    } = useMembers();

    const {
        plans,
        isLoading: plansLoading,
    } = useMembershipPlans();

    const existingMember = memberId
        ? getMember(memberId)
        : undefined;

    const [form, setForm] = useState<MemberFormValues>(emptyForm);
    const [password, setPassword] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formInitialized, setFormInitialized] = useState(false);

    const isEditing = Boolean(memberId);
    const isLoading = membersLoading || plansLoading;

    const activePlans = useMemo(
        () =>
            plans.filter(
                (plan) =>
                    plan.status === "Active" ||
                    plan.id === existingMember?.planId
            ),
        [plans, existingMember?.planId]
    );

    // Initialize form after backend data has loaded.
    useEffect(() => {
        if (isLoading) return;

        if (isEditing) {
            if (!existingMember) return;

            const {
                id: _id,
                ...values
            } = existingMember;

            setForm(values);
            setFormInitialized(true);
            return;
        }

        if (!formInitialized) {
            const firstPlan = activePlans[0];

            setForm({
                ...emptyForm,
                plan: firstPlan?.name ?? "",
                planId: firstPlan?.id ?? "",
                expiryDate: firstPlan
                    ? calculateExpiryDate(
                        emptyForm.joinDate,
                        Number(firstPlan.duration)
                    )
                    : "",
            });

            setFormInitialized(true);
        }
    }, [
        isLoading,
        isEditing,
        existingMember,
        formInitialized,
        activePlans,
    ]);

    // General form changes.
    const handleChange = (
        field: keyof MemberFormValues,
        value: string
    ) => {
        setForm((previous) => ({
            ...previous,
            [field]: value,
        }));
    };

    // Membership plan selection.
    const handlePlanChange = (planId: string) => {
        const selectedPlan = plans.find(
            (plan) => plan.id === planId
        );

        if (!selectedPlan) return;

        const expiryDate = calculateExpiryDate(
            form.joinDate,
            Number(selectedPlan.duration)
        );

        setForm((previous) => ({
            ...previous,
            planId: selectedPlan.id,
            plan: selectedPlan.name,
            expiryDate,
        }));
    };

    // Join date changes also recalculate expiry.
    const handleJoinDateChange = (joinDate: string) => {
        const selectedPlan = plans.find(
            (plan) => plan.id === form.planId
        );

        const expiryDate = selectedPlan
            ? calculateExpiryDate(
                joinDate,
                Number(selectedPlan.duration)
            )
            : form.expiryDate;

        setForm((previous) => ({
            ...previous,
            joinDate,
            expiryDate,
        }));
    };

    // Form submission.
    const handleSubmit = async (
        event: FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        if (!form.planId) {
            showToast({
                title: "Membership plan required",
                message: "Please select an active membership plan.",
                variant: "error",
            });
            return;
        }

        if (!isEditing && password.length < 8) {
            showToast({
                title: "Invalid password",
                message: "Password must contain at least 8 characters.",
                variant: "error",
            });
            return;
        }

        setIsSubmitting(true);

        try {
            if (isEditing) {
                if (!existingMember) {
                    throw new Error("Member not found.");
                }

                const updatedMember: Member = {
                    ...form,
                    id: existingMember.id,
                };

                await updateMember(
                    updatedMember,
                    password || undefined
                );

                showToast({
                    title: "Member updated",
                    message: `${form.name} has been updated successfully.`,
                    variant: "success",
                });

                navigate(`/admin/members/${memberId}`);
            } else {
                const { plan: _plan, ...memberPayload } = form;

                await addMember({
                    ...memberPayload,
                    password,
                });

                showToast({
                    title: "Member created",
                    message: `${form.name} has been added successfully.`,
                    variant: "success",
                });

                navigate("/admin/members");
            }
        } catch (error) {
            showToast({
                title: isEditing
                    ? "Unable to update member"
                    : "Unable to create member",
                message: getApiErrorMessage(error),
                variant: "error",
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    // Loading state.
    if (isLoading || (isEditing && !formInitialized)) {
        return (
            <div className="flex min-h-64 items-center justify-center">
                <p className="text-sm text-gray-500">
                    Loading member information...
                </p>
            </div>
        );
    }

    // Member not found.
    if (isEditing && !existingMember) {
        return (
            <div className="rounded-xl border border-gray-200 bg-white p-8 text-center">
                <h2 className="font-semibold text-gray-900">
                    Member not found
                </h2>

                <button
                    type="button"
                    onClick={() => navigate("/admin/members")}
                    className="mt-4 text-sm font-medium text-emerald-700"
                >
                    Back to members
                </button>
            </div>
        );
    }

    const inputClass =
        "mt-1.5 h-10 w-full rounded-lg border border-gray-200 px-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100";

    const labelClass = "text-sm font-medium text-gray-700";

    return (
        <div className="mx-auto max-w-4xl space-y-6">
            {/* Back button */}
            <Button
                onClick={() => navigate("/admin/members")}
            >
                <ArrowLeft size={17} /> Back to Members
            </Button>

            {/* Page heading */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">
                    {isEditing ? "Edit Member" : "Add New Member"}
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    {isEditing
                        ? "Update the member's information."
                        : "Enter the information to register a new gym member."}
                </p>
            </div>

            <form
                onSubmit={handleSubmit}
                className="space-y-6 rounded-xl border border-gray-200 bg-white p-5 shadow-sm md:p-7"
            >
                {/* Personal information */}
                <section>
                    <h2 className="mb-4 text-base font-semibold text-gray-900">
                        Personal Information
                    </h2>

                    <div className="grid gap-5 sm:grid-cols-2">
                        <label className={labelClass}>
                            Full Name *
                            <input
                                required
                                value={form.name}
                                onChange={(e) =>
                                    handleChange("name", e.target.value)
                                }
                                className={inputClass}
                                placeholder="Enter full name"
                            />
                        </label>

                        <label className={labelClass}>
                            Email Address *
                            <input
                                required
                                type="email"
                                value={form.email}
                                onChange={(e) =>
                                    handleChange("email", e.target.value)
                                }
                                className={inputClass}
                                placeholder="example@email.com"
                            />
                        </label>

                        <label className={labelClass}>
                            Phone Number *
                            <input
                                required
                                type="tel"
                                value={form.phone}
                                onChange={(e) =>
                                    handleChange("phone", e.target.value)
                                }
                                className={inputClass}
                                placeholder="98XXXXXXXX"
                            />
                        </label>

                        <label className={labelClass}>
                            Date of Birth
                            <input
                                type="date"
                                value={form.dateOfBirth}
                                onChange={(e) =>
                                    handleChange("dateOfBirth", e.target.value)
                                }
                                className={inputClass}
                            />
                        </label>

                        <label className={labelClass}>
                            Gender
                            <select
                                value={form.gender}
                                onChange={(e) =>
                                    handleChange(
                                        "gender",
                                        e.target.value as Gender
                                    )
                                }
                                className={inputClass}
                            >
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                            </select>
                        </label>

                        <label className={labelClass}>
                            Emergency Contact *
                            <input
                                required
                                type="tel"
                                value={form.emergencyContact}
                                onChange={(e) =>
                                    handleChange(
                                        "emergencyContact",
                                        e.target.value
                                    )
                                }
                                className={inputClass}
                                placeholder="Emergency phone number"
                            />
                        </label>

                        <label className={`${labelClass} sm:col-span-2`}>
                            Address
                            <input
                                value={form.address}
                                onChange={(e) =>
                                    handleChange("address", e.target.value)
                                }
                                className={inputClass}
                                placeholder="Enter address"
                            />
                        </label>
                    </div>
                </section>

                <div className="border-t border-gray-100" />

                {/* Account information */}
                <section>
                    <h2 className="mb-4 text-base font-semibold text-gray-900">
                        Account Information
                    </h2>

                    <label className={labelClass}>
                        {isEditing
                            ? "New Password (Optional)"
                            : "Password *"}

                        <input
                            type="password"
                            required={!isEditing}
                            minLength={8}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className={inputClass}
                            placeholder={
                                isEditing
                                    ? "Leave blank to keep current password"
                                    : "Minimum 8 characters"
                            }
                            autoComplete="new-password"
                        />
                    </label>

                    <p className="mt-1.5 text-xs text-gray-500">
                        {isEditing
                            ? "Only enter a password if you want to change the member's login password."
                            : "This password will be used by the member to log in to FitTrack."}
                    </p>
                </section>

                <div className="border-t border-gray-100" />

                {/* Membership information */}
                <section>
                    <h2 className="mb-4 text-base font-semibold text-gray-900">
                        Membership Information
                    </h2>

                    <div className="grid gap-5 sm:grid-cols-2">
                        <label className={labelClass}>
                            Membership Plan *

                            <select
                                required
                                value={form.planId}
                                onChange={(e) =>
                                    handlePlanChange(e.target.value)
                                }
                                className={inputClass}
                            >
                                <option value="" disabled>
                                    Select membership plan
                                </option>

                                {activePlans.map((plan) => (
                                    <option
                                        key={plan.id}
                                        value={plan.id}
                                    >
                                        {plan.name} — NPR {plan.price}
                                    </option>
                                ))}
                            </select>
                        </label>

                        <label className={labelClass}>
                            Membership Status

                            <select
                                value={form.status}
                                onChange={(e) =>
                                    handleChange(
                                        "status",
                                        e.target.value as MemberStatus
                                    )
                                }
                                className={inputClass}
                            >
                                <option value="Active">Active</option>
                                <option value="Pending">Pending</option>
                                <option value="Expired">Expired</option>
                            </select>
                        </label>

                        <label className={labelClass}>
                            Join Date
                            <input
                                required
                                type="date"
                                value={form.joinDate}
                                onChange={(e) =>
                                    handleJoinDateChange(e.target.value)
                                }
                                className={inputClass}
                            />
                        </label>

                        <label className={labelClass}>
                            Expiry Date
                            <input
                                required
                                type="date"
                                value={form.expiryDate}
                                onChange={(e) =>
                                    handleChange(
                                        "expiryDate",
                                        e.target.value
                                    )
                                }
                                className={inputClass}
                            />
                        </label>
                    </div>
                </section>

                <div className="border-t border-gray-100" />

                {/* Additional notes */}
                <section>
                    <label className={labelClass}>
                        Additional Notes

                        <textarea
                            rows={4}
                            value={form.notes ?? ""}
                            onChange={(e) =>
                                handleChange("notes", e.target.value)
                            }
                            className="mt-1.5 w-full rounded-lg border border-gray-200 p-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                            placeholder="Additional information about this member..."
                        />
                    </label>
                </section>

                {/* Form actions */}
                <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">
                    <Button
                        type="button"
                        variant="secondary"
                        onClick={() => navigate("/admin/members")}
                    >
                        Cancel
                    </Button>

                    <Button
                        type="submit"
                        variant="primary"
                        disabled={
                            isSubmitting ||
                            activePlans.length === 0
                        }
                    >
                        {isSubmitting
                            ? "Saving..."
                            : isEditing
                                ? "Save Changes"
                                : "Create Member"}
                    </Button>
                </div>
            </form>
        </div>
    );
}
