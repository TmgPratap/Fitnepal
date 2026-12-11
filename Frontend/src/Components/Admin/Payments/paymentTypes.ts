export type PaymentStatus =
    | "Paid"
    | "Pending"
    | "Failed"
    | "Refunded";

export type PaymentMethod =
    | "Cash"
    | "eSewa"
    | "Khalti"
    | "Bank Transfer"
    | "Card";

export interface Payment {
    id: string;
    transactionId: string;
    memberId: string;
    memberName: string;
    membershipPlan: string;
    amount: number;
    paymentMethod: PaymentMethod;
    status: PaymentStatus;
    paymentDate: string;
    dueDate?: string;
    description?: string;
}

export type PaymentFormData = Omit<Payment, "id">;