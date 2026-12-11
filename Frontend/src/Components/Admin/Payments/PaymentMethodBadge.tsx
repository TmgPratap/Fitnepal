import type { PaymentMethod } from "./paymentTypes";

interface PaymentMethodBadgeProps {
    method: PaymentMethod;
}

const styles: Record<PaymentMethod, string> = {
    Cash: "bg-gray-100 text-gray-700",
    eSewa: "bg-green-50 text-green-700",
    Khalti: "bg-purple-50 text-purple-700",
    "Bank Transfer": "bg-blue-50 text-blue-700",
    Card: "bg-indigo-50 text-indigo-700",
};

export default function PaymentMethodBadge({
    method,
}: PaymentMethodBadgeProps) {
    return (
        <span
            className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-medium ${styles[method]}`}
        >
            {method}
        </span>
    );
}