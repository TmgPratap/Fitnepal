import type { ReactNode } from "react";

export type ToastVariant = "success" | "error" | "warning" | "info";
export interface ToastProps {
  open: boolean;
  title?: string;
  message: ReactNode;
  variant?: ToastVariant;
  onClose?: () => void;
}

const styles: Record<ToastVariant, string> = {
  success: "border-green-200 bg-green-50 text-green-800",
  error: "border-red-200 bg-red-50 text-red-800",
  warning: "border-amber-200 bg-amber-50 text-amber-800",
  info: "border-blue-200 bg-blue-50 text-blue-800",
};

export default function Toast({ open, title, message, variant = "success", onClose }: ToastProps) {
  if (!open) return null;
  return <div role="status" className={`flex max-w-sm items-start justify-between gap-4 rounded-xl border p-4 shadow-sm ${styles[variant]}`}>
    <div>{title && <p className="text-sm font-semibold">{title}</p>}<div className="mt-0.5 text-sm">{message}</div></div>
    {onClose && <button type="button" aria-label="Dismiss notification" onClick={onClose} className="rounded p-1 opacity-70 hover:bg-black/5">✕</button>}
  </div>;
}
