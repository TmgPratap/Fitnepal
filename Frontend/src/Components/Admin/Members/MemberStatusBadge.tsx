
import type { MemberStatus } from "./memberTypes";

interface MemberStatusBadgeProps {
    status: MemberStatus;
}

const styles: Record<MemberStatus, string> = {
    Active: "bg-emerald-50 text-emerald-700",
    Pending: "bg-amber-50 text-amber-700",
    Expired: "bg-red-50 text-red-600",
};

export default function MemberStatusBadge({
    status,
}: MemberStatusBadgeProps) {
    return (
        <span
            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${styles[status]}`}
        >
            {status}
        </span>
    );
}
