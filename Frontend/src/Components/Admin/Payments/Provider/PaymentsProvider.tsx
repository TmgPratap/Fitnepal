import {
    createContext,
    useContext,
    useState,
    type ReactNode,
} from "react";

import { initialPayments } from "../paymentData";
import type { Payment } from "../paymentTypes";

interface PaymentsContextType {
    payments: Payment[];
    addPayment: (payment: Payment) => void;
    updatePayment: (payment: Payment) => void;
    deletePayment: (id: string) => void;
    getPayment: (id: string) => Payment | undefined;
}

const PaymentsContext = createContext<
    PaymentsContextType | undefined
>(undefined);

export function PaymentsProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [payments, setPayments] =
        useState<Payment[]>(initialPayments);

    const addPayment = (payment: Payment) => {
        setPayments((previous) => [payment, ...previous]);
    };

    const updatePayment = (updatedPayment: Payment) => {
        setPayments((previous) =>
            previous.map((payment) =>
                payment.id === updatedPayment.id
                    ? updatedPayment
                    : payment
            )
        );
    };

    const deletePayment = (id: string) => {
        setPayments((previous) =>
            previous.filter((payment) => payment.id !== id)
        );
    };

    const getPayment = (id: string) =>
        payments.find((payment) => payment.id === id);

    return (
        <PaymentsContext.Provider
            value={{
                payments,
                addPayment,
                updatePayment,
                deletePayment,
                getPayment,
            }}
        >
            {children}
        </PaymentsContext.Provider>
    );
}

export function usePayments() {
    const context = useContext(PaymentsContext);

    if (!context) {
        throw new Error(
            "usePayments must be used inside PaymentsProvider"
        );
    }

    return context;
}