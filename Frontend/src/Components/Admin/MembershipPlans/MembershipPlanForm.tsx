import {
    Plus,
    Trash2,
    X,
} from "lucide-react";

import {
    useEffect,
    useState,
} from "react";

import {
    useNavigate,
    useParams,
} from "react-router-dom";



import type {
    MembershipPlan,
    MembershipPlanDuration,
    MembershipPlanStatus,
} from "./membershipPlanTypes";
import { useMembershipPlans } from "./Provider/MembershipPlansProvider";
import { Button, useToast } from "../../UI";

const durations: MembershipPlanDuration[] = [
    "1 Month",
    "3 Months",
    "6 Months",
    "12 Months",
];

interface FormState {
    name: string;
    description: string;
    price: string;
    duration: MembershipPlanDuration;
    features: string[];
    status: MembershipPlanStatus;
}

const emptyForm: FormState = {
    name: "",
    description: "",
    price: "",
    duration: "1 Month",
    features: [""],
    status: "Active",
};

export default function MembershipPlanForm() {
    const navigate = useNavigate();
    const { showToast } = useToast();


    const { planId } = useParams<{
        planId?: string;
    }>();

    const {
        plans,
        addPlan,
        updatePlan,
    } = useMembershipPlans();

    const existingPlan = planId
        ? plans.find((plan) => plan.id === planId)
        : undefined;

    const [form, setForm] =
        useState<FormState>(emptyForm);

    const [errors, setErrors] = useState<
        Record<string, string>
    >({});

    const isEditMode = Boolean(planId);

    useEffect(() => {
        if (existingPlan) {
            setForm({
                name: existingPlan.name,
                description: existingPlan.description,
                price: String(existingPlan.price),
                duration: existingPlan.duration,
                features:
                    existingPlan.features.length > 0
                        ? existingPlan.features
                        : [""],
                status: existingPlan.status,
            });
        }
    }, [existingPlan]);

    const updateField = <
        K extends keyof FormState
    >(
        field: K,
        value: FormState[K]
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

    const updateFeature = (
        index: number,
        value: string
    ) => {
        setForm((current) => ({
            ...current,
            features: current.features.map(
                (feature, featureIndex) =>
                    featureIndex === index
                        ? value
                        : feature
            ),
        }));
    };

    const addFeature = () => {
        setForm((current) => ({
            ...current,
            features: [
                ...current.features,
                "",
            ],
        }));
    };

    const removeFeature = (index: number) => {
        setForm((current) => {
            if (current.features.length === 1) {
                return current;
            }

            return {
                ...current,
                features: current.features.filter(
                    (_, featureIndex) =>
                        featureIndex !== index
                ),
            };
        });
    };

    const validate = () => {
        const nextErrors: Record<string, string> =
            {};

        if (!form.name.trim()) {
            nextErrors.name =
                "Plan name is required.";
        }

        if (!form.description.trim()) {
            nextErrors.description =
                "Description is required.";
        }

        if (!form.price.trim()) {
            nextErrors.price =
                "Price is required.";
        } else if (
            Number(form.price) <= 0
        ) {
            nextErrors.price =
                "Price must be greater than 0.";
        }

        const validFeatures =
            form.features.filter(
                (feature) => feature.trim()
            );

        if (validFeatures.length === 0) {
            nextErrors.features =
                "Add at least one feature.";
        }

        setErrors(nextErrors);

        return Object.keys(nextErrors).length === 0;
    };

    const handleSubmit = (
        event: React.FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        if (!validate()) return;

        const cleanedFeatures =
            form.features
                .map((feature) => feature.trim())
                .filter(Boolean);

        const plan: MembershipPlan = {
            id:
                existingPlan?.id ??
                `PLAN${Date.now()}`,

            name: form.name.trim(),

            description:
                form.description.trim(),

            price: Number(form.price),

            duration: form.duration,

            features: cleanedFeatures,

            status: form.status,

            createdAt:
                existingPlan?.createdAt ??
                new Date()
                    .toISOString()
                    .split("T")[0],
        };

        if (existingPlan) {
            updatePlan(plan);
            showToast({
                title: "Membership Plan Updated",
                message: `${form.name} membership has been updated successfully.`,
                variant: "success",
            });
            navigate(`/admin/membership-plans/${planId}`);

        } else {
            addPlan(plan);
            showToast({
                title: "Membership Plan created",
                message: `${form.name} membership has been added successfully.`,
                variant: "success",
            });
            navigate("/admin/membership-plans");
        }

    };

    if (planId && !existingPlan) {
        return (
            <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
                <h2 className="text-lg font-semibold text-gray-900">
                    Plan not found
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                    The membership plan you're looking
                    for does not exist.
                </p>

                <div className="mt-5">
                    <Button
                        variant="outline"
                        onClick={() =>
                            navigate(
                                "/admin/membership-plans"
                            )
                        }
                    >
                        Back to Plans
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="mx-auto max-w-4xl space-y-6"
        >
            <div className="flex items-start justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
                        {isEditMode
                            ? "Edit Membership Plan"
                            : "Create Membership Plan"}
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Configure pricing, duration, benefits,
                        and availability.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() =>
                        navigate(
                            "/admin/membership-plans"
                        )
                    }
                    className="
                        rounded-lg p-2
                        text-gray-400
                        transition-all
                        duration-200
                        hover:bg-gray-100
                        hover:text-gray-700
                        active:scale-95
                    "
                    aria-label="Close"
                >
                    <X size={20} />
                </button>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white">
                <div className="border-b border-gray-200 px-6 py-5">
                    <h2 className="font-semibold text-gray-900">
                        Basic Information
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Give your membership plan a clear name
                        and description.
                    </p>
                </div>

                <div className="grid gap-5 p-6 md:grid-cols-2">
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            Plan Name
                        </label>

                        <input
                            value={form.name}
                            onChange={(event) =>
                                updateField(
                                    "name",
                                    event.target.value
                                )
                            }
                            placeholder="e.g. Premium"
                            className="
                                h-10 w-full rounded-lg
                                border border-gray-200
                                px-3
                                text-sm
                                outline-none
                                transition-all
                                duration-200
                                focus:border-emerald-500
                                focus:ring-2
                                focus:ring-emerald-500/10
                            "
                        />

                        {errors.name && (
                            <p className="mt-1 text-xs text-red-600">
                                {errors.name}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            Status
                        </label>

                        <select
                            value={form.status}
                            onChange={(event) =>
                                updateField(
                                    "status",
                                    event.target
                                        .value as MembershipPlanStatus
                                )
                            }
                            className="
                                h-10 w-full rounded-lg
                                border border-gray-200
                                bg-white
                                px-3
                                text-sm
                                outline-none
                                transition-all
                                duration-200
                                focus:border-emerald-500
                                focus:ring-2
                                focus:ring-emerald-500/10
                            "
                        >
                            <option value="Active">
                                Active
                            </option>

                            <option value="Inactive">
                                Inactive
                            </option>
                        </select>
                    </div>

                    <div className="md:col-span-2">
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            Description
                        </label>

                        <textarea
                            value={form.description}
                            onChange={(event) =>
                                updateField(
                                    "description",
                                    event.target.value
                                )
                            }
                            placeholder="Describe what this membership plan offers..."
                            rows={3}
                            className="
                                w-full resize-none rounded-lg
                                border border-gray-200
                                px-3 py-2.5
                                text-sm
                                outline-none
                                transition-all
                                duration-200
                                focus:border-emerald-500
                                focus:ring-2
                                focus:ring-emerald-500/10
                            "
                        />

                        {errors.description && (
                            <p className="mt-1 text-xs text-red-600">
                                {errors.description}
                            </p>
                        )}
                    </div>
                </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white">
                <div className="border-b border-gray-200 px-6 py-5">
                    <h2 className="font-semibold text-gray-900">
                        Pricing & Duration
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Set the membership price in Nepalese
                        Rupees.
                    </p>
                </div>

                <div className="grid gap-5 p-6 md:grid-cols-2">
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            Price
                        </label>

                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-medium text-gray-500">
                                NPR
                            </span>

                            <input
                                type="number"
                                min="0"
                                step="100"
                                value={form.price}
                                onChange={(event) =>
                                    updateField(
                                        "price",
                                        event.target.value
                                    )
                                }
                                placeholder="5000"
                                className="
                                    h-10 w-full rounded-lg
                                    border border-gray-200
                                    pl-14 pr-3
                                    text-sm
                                    outline-none
                                    transition-all
                                    duration-200
                                    focus:border-emerald-500
                                    focus:ring-2
                                    focus:ring-emerald-500/10
                                "
                            />
                        </div>

                        {errors.price && (
                            <p className="mt-1 text-xs text-red-600">
                                {errors.price}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            Duration
                        </label>

                        <select
                            value={form.duration}
                            onChange={(event) =>
                                updateField(
                                    "duration",
                                    event.target
                                        .value as MembershipPlanDuration
                                )
                            }
                            className="
                                h-10 w-full rounded-lg
                                border border-gray-200
                                bg-white
                                px-3
                                text-sm
                                outline-none
                                transition-all
                                duration-200
                                focus:border-emerald-500
                                focus:ring-2
                                focus:ring-emerald-500/10
                            "
                        >
                            {durations.map(
                                (duration) => (
                                    <option
                                        key={duration}
                                        value={duration}
                                    >
                                        {duration}
                                    </option>
                                )
                            )}
                        </select>
                    </div>
                </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white">
                <div className="flex items-center justify-between border-b border-gray-200 px-6 py-5">
                    <div>
                        <h2 className="font-semibold text-gray-900">
                            Plan Features
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            List the benefits included in this
                            membership.
                        </p>
                    </div>

                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        leftIcon={<Plus size={15} />}
                        onClick={addFeature}
                    >
                        Add Feature
                    </Button>
                </div>

                <div className="space-y-3 p-6">
                    {form.features.map(
                        (feature, index) => (
                            <div
                                key={index}
                                className="flex gap-2"
                            >
                                <input
                                    value={feature}
                                    onChange={(event) =>
                                        updateFeature(
                                            index,
                                            event.target
                                                .value
                                        )
                                    }
                                    placeholder={`Feature ${index + 1
                                        }`}
                                    className="
                                        h-10 flex-1 rounded-lg
                                        border border-gray-200
                                        px-3
                                        text-sm
                                        outline-none
                                        transition-all
                                        duration-200
                                        focus:border-emerald-500
                                        focus:ring-2
                                        focus:ring-emerald-500/10
                                    "
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        removeFeature(
                                            index
                                        )
                                    }
                                    disabled={
                                        form.features
                                            .length === 1
                                    }
                                    className="
                                        rounded-lg
                                        p-2.5
                                        text-gray-400
                                        transition-all
                                        duration-200
                                        hover:bg-red-50
                                        hover:text-red-600
                                        active:scale-95
                                        disabled:pointer-events-none
                                        disabled:opacity-30
                                    "
                                    aria-label="Remove feature"
                                >
                                    <Trash2 size={17} />
                                </button>
                            </div>
                        )
                    )}

                    {errors.features && (
                        <p className="text-xs text-red-600">
                            {errors.features}
                        </p>
                    )}
                </div>
            </div>

            <div className="flex justify-end gap-3">
                <Button
                    type="button"
                    variant="outline"
                    onClick={() =>
                        navigate(
                            "/admin/membership-plans"
                        )
                    }
                >
                    Cancel
                </Button>

                <Button type="submit">
                    {isEditMode
                        ? "Save Changes"
                        : "Create Plan"}
                </Button>
            </div>
        </form>
    );
}