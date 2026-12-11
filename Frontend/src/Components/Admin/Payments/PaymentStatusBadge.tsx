import type { PaymentStatus } from "./paymentTypes";

interface PaymentStatusBadgeProps {
    status: PaymentStatus;
}

const styles: Record<PaymentStatus, string> = {
    Paid: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
    Pending: "bg-amber-50 text-amber-700 ring-amber-600/20",
    Failed: "bg-red-50 text-red-700 ring-red-600/20",
    Refunded: "bg-blue-50 text-blue-700 ring-blue-600/20",
};

export default function PaymentStatusBadge({
    status,
}: PaymentStatusBadgeProps) {
    return (
        <span
            className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${styles[status]}`}
        >
            {status}
        </span>
    );
}