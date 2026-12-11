import { useMemo, useState } from "react";
import {
    Banknote,
    CircleAlert,
    Clock,
    ReceiptText,
} from "lucide-react";

import { ConfirmDeleteModal, useToast } from "../../UI";
import { usePayments } from "./Provider/PaymentsProvider";
import PaymentToolbar from "./PaymentToolbar";
import PaymentTable from "./PaymentTable";
import type { Payment } from "./paymentTypes";

const PAGE_SIZE = 6;

const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-NP", {
        style: "currency",
        currency: "NPR",
        maximumFractionDigits: 0,
    }).format(amount);

export default function PaymentList() {
    const { payments, deletePayment } = usePayments();
    const { showToast } = useToast();

    const [searchQuery, setSearchQuery] = useState("");
    const [selectedStatus, setSelectedStatus] = useState("All");
    const [selectedMethod, setSelectedMethod] = useState("All");
    const [selectedDate, setSelectedDate] = useState("");

    const [currentPage, setCurrentPage] = useState(1);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [selectedPayment, setSelectedPayment] =
        useState<Payment | null>(null);

    const totalRevenue = payments
        .filter((payment) => payment.status === "Paid")
        .reduce((total, payment) => total + payment.amount, 0);

    const pendingAmount = payments
        .filter((payment) => payment.status === "Pending")
        .reduce((total, payment) => total + payment.amount, 0);

    const failedCount = payments.filter(
        (payment) => payment.status === "Failed"
    ).length;

    const filteredPayments = useMemo(() => {
        return payments.filter((payment) => {
            const query = searchQuery.toLowerCase();

            const matchesSearch =
                payment.memberName.toLowerCase().includes(query) ||
                payment.memberId.toLowerCase().includes(query) ||
                payment.transactionId.toLowerCase().includes(query);

            const matchesStatus =
                selectedStatus === "All" ||
                payment.status === selectedStatus;

            const matchesMethod =
                selectedMethod === "All" ||
                payment.paymentMethod === selectedMethod;

            const matchesDate =
                !selectedDate || payment.paymentDate === selectedDate;

            return (
                matchesSearch &&
                matchesStatus &&
                matchesMethod &&
                matchesDate
            );
        });
    }, [
        payments,
        searchQuery,
        selectedStatus,
        selectedMethod,
        selectedDate,
    ]);

    const totalPages = Math.max(
        1,
        Math.ceil(filteredPayments.length / PAGE_SIZE)
    );

    const safeCurrentPage = Math.min(currentPage, totalPages);

    const paginatedPayments = filteredPayments.slice(
        (safeCurrentPage - 1) * PAGE_SIZE,
        safeCurrentPage * PAGE_SIZE
    );

    const stats = [
        {
            title: "Total Revenue",
            value: formatCurrency(totalRevenue),
            icon: Banknote,
            color: "bg-emerald-50 text-emerald-600",
            description: "Successfully paid transactions",
        },
        {
            title: "Pending Amount",
            value: formatCurrency(pendingAmount),
            icon: Clock,
            color: "bg-amber-50 text-amber-600",
            description: "Awaiting payment",
        },
        {
            title: "Total Transactions",
            value: payments.length.toString(),
            icon: ReceiptText,
            color: "bg-blue-50 text-blue-600",
            description: "All recorded transactions",
        },
        {
            title: "Failed Payments",
            value: failedCount.toString(),
            icon: CircleAlert,
            color: "bg-red-50 text-red-600",
            description: "Unsuccessful transactions",
        },
    ];

    const handleDeleteClick = (payment: Payment) => {
        setSelectedPayment(payment);
        setDeleteModalOpen(true);
    };

    const handleCloseDeleteModal = () => {
        setDeleteModalOpen(false);
        setSelectedPayment(null);
    };

    const handleConfirmDelete = () => {
        if (!selectedPayment) return;

        deletePayment(selectedPayment.id);

        showToast({
            title: "Payment deleted",
            message: `${selectedPayment.transactionId} has been removed successfully.`,
            variant: "success",
        });

        handleCloseDeleteModal();
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">
                    Payment Management
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                    Manage transactions, monitor revenue, and track member payments.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <div
                            key={stat.title}
                            className="rounded-xl border border-gray-200 bg-white p-5"
                        >
                            <div className="flex items-start justify-between gap-3">
                                <div className="min-w-0">
                                    <p className="text-sm font-medium text-gray-500">
                                        {stat.title}
                                    </p>

                                    <h2 className="mt-2 truncate text-2xl font-bold text-gray-900">
                                        {stat.value}
                                    </h2>

                                    <p className="mt-1 text-xs text-gray-400">
                                        {stat.description}
                                    </p>
                                </div>

                                <div
                                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${stat.color}`}
                                >
                                    <Icon size={21} />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            <PaymentToolbar
                searchQuery={searchQuery}
                setSearchQuery={(value) => {
                    setSearchQuery(value);
                    setCurrentPage(1);
                }}
                selectedStatus={selectedStatus}
                setSelectedStatus={(value) => {
                    setSelectedStatus(value);
                    setCurrentPage(1);
                }}
                selectedMethod={selectedMethod}
                setSelectedMethod={(value) => {
                    setSelectedMethod(value);
                    setCurrentPage(1);
                }}
                selectedDate={selectedDate}
                setSelectedDate={(value) => {
                    setSelectedDate(value);
                    setCurrentPage(1);
                }}
            />

            <PaymentTable
                payments={paginatedPayments}
                onDelete={handleDeleteClick}
            />

            {filteredPayments.length > 0 && (
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm text-gray-500">
                        Showing{" "}
                        {(safeCurrentPage - 1) * PAGE_SIZE + 1} to{" "}
                        {Math.min(
                            safeCurrentPage * PAGE_SIZE,
                            filteredPayments.length
                        )}{" "}
                        of {filteredPayments.length} transactions
                    </p>

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            disabled={safeCurrentPage === 1}
                            onClick={() =>
                                setCurrentPage((page) => Math.max(1, page - 1))
                            }
                            className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Previous
                        </button>

                        <span className="px-2 text-sm text-gray-600">
                            Page {safeCurrentPage} of {totalPages}
                        </span>

                        <button
                            type="button"
                            disabled={safeCurrentPage === totalPages}
                            onClick={() =>
                                setCurrentPage((page) =>
                                    Math.min(totalPages, page + 1)
                                )
                            }
                            className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Next
                        </button>
                    </div>
                </div>
            )}

            <ConfirmDeleteModal
                open={deleteModalOpen}
                onClose={handleCloseDeleteModal}
                onConfirm={handleConfirmDelete}
                itemType="Payment"
                itemName={selectedPayment?.transactionId}
                description="This payment record will be permanently removed from your system. This action cannot be undone."
                confirmText="Delete Payment"
            />
        </div>
    );
}