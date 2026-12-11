import {
    Check,
    Pencil,
    ArrowLeft,
} from "lucide-react";

import { useNavigate, useParams } from "react-router-dom";



import MembershipPlanStatusBadge from "./MembershipPlanStatusBadge";
import { useMembershipPlans } from "./Provider/MembershipPlansProvider";
import { Button } from "../../UI";

export default function MembershipPlanDetails() {
    const navigate = useNavigate();

    const { planId } = useParams<{
        planId: string;
    }>();

    const { getPlan } =
        useMembershipPlans();

    const plan = planId
        ? getPlan(planId)
        : undefined;

    if (!plan) {
        return (
            <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
                <h2 className="text-lg font-semibold text-gray-900">
                    Plan not found
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                    This membership plan could not be found.
                </p>

                <div className="mt-5">
                    <Button
                        variant="outline"
                        onClick={() =>
                            navigate(
                                "/admin/membership-plans"
                            )
                        }
                        leftIcon={<ArrowLeft size={16} />}
                    >
                        Back to Plans
                    </Button>
                </div>
            </div>
        );
    }

    const formattedPrice =
        new Intl.NumberFormat("en-NP").format(
            plan.price
        );

    return (
        <div className="mx-auto max-w-4xl space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <button
                        type="button"
                        onClick={() =>
                            navigate(
                                "/admin/membership-plans"
                            )
                        }
                        className="
                            mb-3
                            inline-flex
                            items-center gap-1.5
                            text-sm text-gray-500
                            transition-colors
                            duration-200
                            hover:text-gray-900
                        "
                    >
                        <ArrowLeft size={15} />
                        Back to Plans
                    </button>

                    <div className="flex items-center gap-3">
                        <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
                            {plan.name}
                        </h1>

                        <MembershipPlanStatusBadge
                            status={plan.status}
                        />
                    </div>

                    <p className="mt-1 text-sm text-gray-500">
                        {plan.description}
                    </p>
                </div>

                <Button
                    variant="outline"
                    leftIcon={<Pencil size={16} />}
                    onClick={() =>
                        navigate(
                            `/admin/membership-plans/${plan.id}/edit`
                        )
                    }
                >
                    Edit Plan
                </Button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-gray-200 bg-white p-5">
                    <p className="text-sm text-gray-500">
                        Membership Price
                    </p>

                    <p className="mt-2 text-2xl font-semibold text-gray-900">
                        NPR {formattedPrice}
                    </p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-5">
                    <p className="text-sm text-gray-500">
                        Duration
                    </p>

                    <p className="mt-2 text-2xl font-semibold text-gray-900">
                        {plan.duration}
                    </p>
                </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white">
                <div className="border-b border-gray-200 px-6 py-5">
                    <h2 className="font-semibold text-gray-900">
                        Included Features
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Benefits available with the{" "}
                        {plan.name} plan.
                    </p>
                </div>

                <div className="grid gap-3 p-6 sm:grid-cols-2">
                    {plan.features.map(
                        (feature, index) => (
                            <div
                                key={`${feature}-${index}`}
                                className="
                                    flex items-center gap-3
                                    rounded-lg
                                    bg-gray-50
                                    px-4 py-3
                                    transition-colors
                                    duration-200
                                    hover:bg-emerald-50
                                "
                            >
                                <span className="
                                    flex h-7 w-7
                                    shrink-0
                                    items-center justify-center
                                    rounded-full
                                    bg-emerald-100
                                    text-emerald-600
                                ">
                                    <Check size={15} />
                                </span>

                                <span className="text-sm text-gray-700">
                                    {feature}
                                </span>
                            </div>
                        )
                    )}
                </div>
            </div>
        </div>
    );
}