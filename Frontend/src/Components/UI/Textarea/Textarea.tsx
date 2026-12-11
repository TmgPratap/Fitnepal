import type { TextareaHTMLAttributes } from "react";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export default function Textarea({ label, error, helperText, id, required, className = "", ...props }: TextareaProps) {
  const fieldId = id ?? props.name;
  const messageId = fieldId ? `${fieldId}-${error ? "error" : "help"}` : undefined;
  return (
    <div className="flex w-full flex-col gap-1.5">
      {label && <label htmlFor={fieldId} className="text-sm font-medium text-gray-700">{label}{required && <span className="ml-1 text-red-500">*</span>}</label>}
      <textarea id={fieldId} required={required} aria-invalid={!!error} aria-describedby={messageId}
        className={`min-h-24 w-full resize-y rounded-lg border bg-white px-3 py-2.5 text-sm text-gray-800 outline-none placeholder:text-gray-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 disabled:bg-gray-50 ${error ? "border-red-500" : "border-gray-200"} ${className}`} {...props} />
      {error ? <p id={messageId} role="alert" className="text-xs text-red-600">{error}</p> : helperText ? <p id={messageId} className="text-xs text-gray-500">{helperText}</p> : null}
    </div>
  );
}
