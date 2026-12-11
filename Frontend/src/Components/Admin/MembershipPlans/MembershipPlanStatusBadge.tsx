import type { MembershipPlanStatus } from "./membershipPlanTypes";

interface MembershipPlanStatusBadgeProps {
    status: MembershipPlanStatus;
}

export default function MembershipPlanStatusBadge({
    status,
}: MembershipPlanStatusBadgeProps) {
    const styles =
        status === "Active"
            ? "bg-emerald-50 text-emerald-700 ring-emerald-600/20"
            : "bg-gray-100 text-gray-600 ring-gray-500/20";

    return (
        <span
            className={`
                inline-flex items-center
                rounded-full
                px-2.5 py-1
                text-xs font-medium
                ring-1 ring-inset
                ${styles}
            `}
        >
            <span
                className={`
                    mr-1.5
                    h-1.5 w-1.5
                    rounded-full
                    ${status === "Active"
                        ? "bg-emerald-500"
                        : "bg-gray-400"
                    }
                `}
            />
            {status}
        </span>
    );
}