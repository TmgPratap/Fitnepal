import {
    ArrowLeft,
    CalendarDays,
    CreditCard,
    Edit,
    FileText,
    Fingerprint,
    Receipt,
    User,
} from "lucide-react";

import { Link, useParams } from "react-router-dom";

import { usePayments } from "./Provider/PaymentsProvider";
import PaymentStatusBadge from "./PaymentStatusBadge";
import PaymentMethodBadge from "./PaymentMethodBadge";

const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-NP", {
        style: "currency",
        currency: "NPR",
        maximumFractionDigits: 0,
    }).format(amount);

export default function PaymentDetails() {
    const { paymentId } = useParams();
    const { getPayment } = usePayments();

    const payment = paymentId
        ? getPayment(paymentId)
        : undefined;

    if (!payment) {
        return (
            <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
                <h2 className="text-lg font-semibold text-gray-900">
                    Payment not found
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                    This payment may have been deleted or does not exist.
                </p>

                <Link
                    to="/admin/payments"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-emerald-600 hover:text-emerald-700"
                >
                    <ArrowLeft size={16} />
                    Back to Payments
                </Link>
            </div>
        );
    }

    const details = [
        {
            label: "Transaction ID",
            value: payment.transactionId,
            icon: Fingerprint,
        },
        {
            label: "Member Name",
            value: payment.memberName,
            icon: User,
        },
        {
            label: "Member ID",
            value: payment.memberId,
            icon: Fingerprint,
        },
        {
            label: "Membership Plan",
            value: payment.membershipPlan,
            icon: FileText,
        },
        {
            label: "Payment Date",
            value: payment.paymentDate,
            icon: CalendarDays,
        },
        {
            label: "Due Date",
            value: payment.dueDate || "Not specified",
            icon: CalendarDays,
        },
    ];

    return (
        <div className="mx-auto max-w-4xl space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                    <Link
                        to="/admin/payments"
                        className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50"
                    >
                        <ArrowLeft size={19} />
                    </Link>

                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">
                            Payment Details
                        </h1>
                        <p className="mt-1 text-sm text-gray-500">
                            Record ID: {payment.id}
                        </p>
                    </div>
                </div>

                <Link
                    to={`/admin/payments/${payment.id}/edit`}
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 text-sm font-medium text-white hover:bg-emerald-700"
                >
                    <Edit size={16} />
                    Edit Payment
                </Link>
            </div>

            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
                <div className="flex flex-col gap-4 border-b border-gray-100 p-6 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                            <Receipt size={24} />
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">
                                Payment Amount
                            </p>
                            <h2 className="mt-1 text-2xl font-bold text-gray-900">
                                {formatCurrency(payment.amount)}
                            </h2>
                        </div>
                    </div>

                    <PaymentStatusBadge status={payment.status} />
                </div>

                <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2">
                    {details.map((detail) => {
                        const Icon = detail.icon;

                        return (
                            <div
                                key={detail.label}
                                className="flex items-start gap-3"
                            >
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-50 text-gray-500">
                                    <Icon size={19} />
                                </div>

                                <div>
                                    <p className="text-xs font-medium text-gray-500">
                                        {detail.label}
                                    </p>
                                    <p className="mt-1 text-sm font-semibold text-gray-900">
                                        {detail.value}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="border-t border-gray-100 p-6">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div className="flex items-start gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-50 text-gray-500">
                                <CreditCard size={19} />
                            </div>

                            <div>
                                <p className="text-xs font-medium text-gray-500">
                                    Payment Method
                                </p>
                                <div className="mt-2">
                                    <PaymentMethodBadge
                                        method={payment.paymentMethod}
                                    />
                                </div>
                            </div>
                        </div>

                        <div>
                            <p className="text-xs font-medium text-gray-500">
                                Description
                            </p>
                            <p className="mt-1 text-sm text-gray-700">
                                {payment.description || "No description provided."}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}