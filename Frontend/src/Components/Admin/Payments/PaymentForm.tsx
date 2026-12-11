import { useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, Save } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";

import { Button, useToast } from "../../UI";
import { usePayments } from "./Provider/PaymentsProvider";
import type {
    Payment,
    PaymentFormData,
    PaymentMethod,
    PaymentStatus,
} from "./paymentTypes";

const getToday = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
};

const initialForm: PaymentFormData = {
    transactionId: "",
    memberId: "",
    memberName: "",
    membershipPlan: "",
    amount: 0,
    paymentMethod: "Cash",
    status: "Paid",
    paymentDate: getToday(),
    dueDate: "",
    description: "",
};

export default function PaymentForm() {
    const navigate = useNavigate();
    const { paymentId } = useParams();

    const isEditing = Boolean(paymentId);

    const {
        getPayment,
        addPayment,
        updatePayment,
    } = usePayments();

    const { showToast } = useToast();

    const existingPayment = paymentId
        ? getPayment(paymentId)
        : undefined;

    const [form, setForm] = useState<PaymentFormData>(initialForm);

    useEffect(() => {
        if (existingPayment) {
            setForm({
                transactionId: existingPayment.transactionId,
                memberId: existingPayment.memberId,
                memberName: existingPayment.memberName,
                membershipPlan: existingPayment.membershipPlan,
                amount: existingPayment.amount,
                paymentMethod: existingPayment.paymentMethod,
                status: existingPayment.status,
                paymentDate: existingPayment.paymentDate,
                dueDate: existingPayment.dueDate ?? "",
                description: existingPayment.description ?? "",
            });
        }
    }, [existingPayment]);

    const handleChange = (
        field: keyof PaymentFormData,
        value: string | number
    ) => {
        setForm((previous) => ({
            ...previous,
            [field]: value,
        }));
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (isEditing && !existingPayment) {
            showToast({
                title: "Payment not found",
                message: "The payment record you are trying to update could not be found.",
                variant: "error",
            });
            return;
        }

        if (form.amount <= 0 || !Number.isFinite(form.amount)) {
            showToast({
                title: "Invalid amount",
                message: "Please enter a payment amount greater than zero.",
                variant: "warning",
            });
            return;
        }

        const payment: Payment = {
            ...form,
            id: existingPayment?.id ?? `PAY${Date.now()}`,
            transactionId:
                form.transactionId.trim() ||
                `TXN-${Date.now()}`,
            dueDate: form.dueDate || undefined,
            description: form.description?.trim() || undefined,
        };

        if (isEditing) {
            updatePayment(payment);

            showToast({
                title: "Payment updated",
                message: `${payment.transactionId} has been updated successfully.`,
                variant: "success",
            });

            navigate(`/admin/payments/${payment.id}`);
        } else {
            addPayment(payment);

            showToast({
                title: "Payment recorded",
                message: `${payment.transactionId} has been recorded successfully.`,
                variant: "success",
            });

            navigate("/admin/payments");
        }
    };

    return (
        <div className="mx-auto max-w-4xl space-y-6">
            <div className="flex items-center gap-3">
                <Link
                    to="/admin/payments"
                    className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50"
                >
                    <ArrowLeft size={19} />
                </Link>

                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        {isEditing ? "Edit Payment" : "Record Payment"}
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        {isEditing
                            ? "Update transaction and payment information."
                            : "Enter member and transaction information to record a payment."}
                    </p>
                </div>
            </div>

            <form
                onSubmit={handleSubmit}
                className="space-y-6 rounded-xl border border-gray-200 bg-white p-6"
            >
                {/* Member Information */}
                <div>
                    <h2 className="text-base font-semibold text-gray-900">
                        Member Information
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Enter the member associated with this payment.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            Member Name *
                        </label>
                        <input
                            required
                            value={form.memberName}
                            onChange={(e) =>
                                handleChange("memberName", e.target.value)
                            }
                            placeholder="Enter member name"
                            className="h-10 w-full rounded-lg border border-gray-200 px-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                        />
                    </div>

                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            Member ID *
                        </label>
                        <input
                            required
                            value={form.memberId}
                            onChange={(e) =>
                                handleChange("memberId", e.target.value)
                            }
                            placeholder="e.g. FT1001"
                            className="h-10 w-full rounded-lg border border-gray-200 px-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                        />
                    </div>

                    <div className="sm:col-span-2">
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            Membership Plan *
                        </label>
                        <input
                            required
                            value={form.membershipPlan}
                            onChange={(e) =>
                                handleChange("membershipPlan", e.target.value)
                            }
                            placeholder="e.g. Premium"
                            className="h-10 w-full rounded-lg border border-gray-200 px-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                        />
                    </div>
                </div>

                {/* Transaction Information */}
                <div className="border-t border-gray-100 pt-5">
                    <h2 className="text-base font-semibold text-gray-900">
                        Transaction Information
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Enter the payment amount and transaction details.
                    </p>

                    <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                Transaction ID
                            </label>
                            <input
                                value={form.transactionId}
                                onChange={(e) =>
                                    handleChange("transactionId", e.target.value)
                                }
                                placeholder="Auto-generated if empty"
                                className="h-10 w-full rounded-lg border border-gray-200 px-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                            />
                        </div>

                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                Amount (NPR) *
                            </label>
                            <input
                                required
                                type="number"
                                min="1"
                                step="0.01"
                                value={form.amount || ""}
                                onChange={(e) =>
                                    handleChange(
                                        "amount",
                                        Number(e.target.value)
                                    )
                                }
                                placeholder="Enter amount"
                                className="h-10 w-full rounded-lg border border-gray-200 px-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                            />
                        </div>

                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                Payment Method *
                            </label>
                            <select
                                required
                                value={form.paymentMethod}
                                onChange={(e) =>
                                    handleChange(
                                        "paymentMethod",
                                        e.target.value as PaymentMethod
                                    )
                                }
                                className="h-10 w-full rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none focus:border-emerald-500"
                            >
                                <option value="Cash">Cash</option>
                                <option value="eSewa">eSewa</option>
                                <option value="Khalti">Khalti</option>
                                <option value="Bank Transfer">Bank Transfer</option>
                                <option value="Card">Card</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                Payment Status *
                            </label>
                            <select
                                required
                                value={form.status}
                                onChange={(e) =>
                                    handleChange(
                                        "status",
                                        e.target.value as PaymentStatus
                                    )
                                }
                                className="h-10 w-full rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none focus:border-emerald-500"
                            >
                                <option value="Paid">Paid</option>
                                <option value="Pending">Pending</option>
                                <option value="Failed">Failed</option>
                                <option value="Refunded">Refunded</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                Payment Date *
                            </label>
                            <input
                                required
                                type="date"
                                value={form.paymentDate}
                                onChange={(e) =>
                                    handleChange("paymentDate", e.target.value)
                                }
                                className="h-10 w-full rounded-lg border border-gray-200 px-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                            />
                        </div>

                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                Due Date
                            </label>
                            <input
                                type="date"
                                value={form.dueDate}
                                onChange={(e) =>
                                    handleChange("dueDate", e.target.value)
                                }
                                className="h-10 w-full rounded-lg border border-gray-200 px-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                            />
                        </div>

                        <div className="sm:col-span-2">
                            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                Description
                            </label>
                            <textarea
                                rows={3}
                                value={form.description ?? ""}
                                onChange={(e) =>
                                    handleChange("description", e.target.value)
                                }
                                placeholder="Add payment description or notes..."
                                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                            />
                        </div>
                    </div>
                </div>

                <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => navigate("/admin/payments")}
                    >
                        Cancel
                    </Button>

                    <Button type="submit">
                        <Save size={16} />
                        {isEditing ? "Save Changes" : "Record Payment"}
                    </Button>
                </div>
            </form>
        </div>
    );
}