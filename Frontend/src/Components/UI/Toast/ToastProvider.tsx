import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useRef,
    useState,
    type ReactNode,
} from "react";

import Toast from "./Toast";
import type { ToastVariant } from "./Toast";

interface ToastState {
    open: boolean;
    title?: string;
    message: ReactNode;
    variant: ToastVariant;
}

interface ToastContextValue {
    showToast: (options: {
        title?: string;
        message: ReactNode;
        variant?: ToastVariant;
    }) => void;
    closeToast: () => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [toast, setToast] = useState<ToastState>({
        open: false,
        message: "",
        variant: "success",
    });

    const timeoutRef =
        useRef<ReturnType<typeof setTimeout> | null>(null);

    const closeToast = useCallback(() => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
        }

        setToast((current) => ({
            ...current,
            open: false,
        }));
    }, []);

    const showToast = useCallback(
        ({
            title,
            message,
            variant = "success",
        }: {
            title?: string;
            message: ReactNode;
            variant?: ToastVariant;
        }) => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }

            setToast({
                open: true,
                title,
                message,
                variant,
            });

            timeoutRef.current = setTimeout(() => {
                setToast((current) => ({
                    ...current,
                    open: false,
                }));
            }, 3000);
        },
        []
    );

    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    return (
        <ToastContext.Provider
            value={{
                showToast,
                closeToast,
            }}
        >
            {children}

            <div className="fixed right-4 top-4 z-100">
                <Toast
                    open={toast.open}
                    title={toast.title}
                    message={toast.message}
                    variant={toast.variant}
                    onClose={closeToast}
                />
            </div>
        </ToastContext.Provider>
    );
}

export function useToast() {
    const context = useContext(ToastContext);

    if (!context) {
        throw new Error(
            "useToast must be used inside ToastProvider"
        );
    }

    return context;
}