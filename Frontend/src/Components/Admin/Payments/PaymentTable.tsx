import { Eye, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

import type { Payment } from "./paymentTypes";
import PaymentStatusBadge from "./PaymentStatusBadge";
import PaymentMethodBadge from "./PaymentMethodBadge";

interface PaymentTableProps {
    payments: Payment[];
    onDelete: (payment: Payment) => void;
}

const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-NP", {
        style: "currency",
        currency: "NPR",
        maximumFractionDigits: 0,
    }).format(amount);

export default function PaymentTable({
    payments,
    onDelete,
}: PaymentTableProps) {
    if (payments.length === 0) {
        return (
            <div className="rounded-xl border border-gray-200 bg-white px-6 py-16 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-500">
                    <Eye size={22} />
                </div>

                <h3 className="mt-4 text-base font-semibold text-gray-900">
                    No payment records found
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                    Try changing your filters or record a new payment.
                </p>
            </div>
        );
    }

    return (
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
            <div className="overflow-x-auto">
                <table className="w-full min-w-262.5 text-left">
                    <thead className="bg-gray-50">
                        <tr className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                            <th className="px-5 py-4">Transaction</th>
                            <th className="px-5 py-4">Member</th>
                            <th className="px-5 py-4">Plan</th>
                            <th className="px-5 py-4">Amount</th>
                            <th className="px-5 py-4">Method</th>
                            <th className="px-5 py-4">Date</th>
                            <th className="px-5 py-4">Status</th>
                            <th className="px-5 py-4 text-right">Actions</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-100">
                        {payments.map((payment) => (
                            <tr
                                key={payment.id}
                                className="transition hover:bg-gray-50/70"
                            >
                                <td className="px-5 py-4">
                                    <p className="text-sm font-semibold text-gray-900">
                                        {payment.transactionId}
                                    </p>
                                    <p className="mt-1 text-xs text-gray-500">
                                        {payment.id}
                                    </p>
                                </td>

                                <td className="px-5 py-4">
                                    <p className="text-sm font-medium text-gray-900">
                                        {payment.memberName}
                                    </p>
                                    <p className="mt-1 text-xs text-gray-500">
                                        {payment.memberId}
                                    </p>
                                </td>

                                <td className="px-5 py-4 text-sm text-gray-600">
                                    {payment.membershipPlan}
                                </td>

                                <td className="px-5 py-4 text-sm font-semibold text-gray-900">
                                    {formatCurrency(payment.amount)}
                                </td>

                                <td className="px-5 py-4">
                                    <PaymentMethodBadge
                                        method={payment.paymentMethod}
                                    />
                                </td>

                                <td className="px-5 py-4 text-sm text-gray-600">
                                    {payment.paymentDate}
                                </td>

                                <td className="px-5 py-4">
                                    <PaymentStatusBadge
                                        status={payment.status}
                                    />
                                </td>

                                <td className="px-5 py-4">
                                    <div className="flex items-center justify-end gap-1">
                                        <Link
                                            to={`/admin/payments/${payment.id}`}
                                            title="View payment"
                                            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                                        >
                                            <Eye size={17} />
                                        </Link>

                                        <button
                                            type="button"
                                            title="Delete payment"
                                            onClick={() => onDelete(payment)}
                                            className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                                        >
                                            <Trash2 size={17} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="border-t border-gray-100 px-5 py-3 text-xs text-gray-500">
                Showing {payments.length} payment records
            </div>
        </div>
    );
}