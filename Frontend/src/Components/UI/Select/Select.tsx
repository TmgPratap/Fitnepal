import type { SelectHTMLAttributes } from "react";

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}
export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  helperText?: string;
  options: SelectOption[];
  placeholder?: string;
}

export default function Select({
  label, error, helperText, options, placeholder = "Select an option",
  id, required, className = "", ...props
}: SelectProps) {
  const selectId = id ?? props.name;
  const messageId = selectId ? `${selectId}-${error ? "error" : "help"}` : undefined;
  return (
    <div className="flex w-full flex-col gap-1.5">
      {label && <label htmlFor={selectId} className="text-sm font-medium text-gray-700">
        {label}{required && <span className="ml-1 text-red-500">*</span>}
      </label>}
      <select
        id={selectId}
        required={required}
        aria-invalid={!!error}
        aria-describedby={messageId}
        className={`h-10 w-full rounded-lg border bg-white px-3 text-sm text-gray-800 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 ${error ? "border-red-500" : "border-gray-200"} disabled:cursor-not-allowed disabled:bg-gray-50 disabled:opacity-60 ${className}`}
        {...props}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => <option key={option.value} value={option.value} disabled={option.disabled}>{option.label}</option>)}
      </select>
      {error ? <p id={messageId} role="alert" className="text-xs text-red-600">{error}</p>
        : helperText ? <p id={messageId} className="text-xs text-gray-500">{helperText}</p> : null}
    </div>
  );
}
