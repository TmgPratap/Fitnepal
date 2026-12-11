import type { InputHTMLAttributes, ReactNode } from "react";

export type InputSize = "sm" | "md" | "lg";
export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  size?: InputSize;
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

const sizes: Record<InputSize, string> = {
  sm: "h-8 text-xs",
  md: "h-10 text-sm",
  lg: "h-12 text-base",
};

export default function Input({
  size = "md", label, error, helperText, leftIcon, rightIcon,
  id, required, disabled, className = "", ...props
}: InputProps) {
  const inputId = id ?? props.name;
  const messageId = inputId ? `${inputId}-${error ? "error" : "help"}` : undefined;

  return (
    <div className="flex w-full flex-col gap-1.5">
      {label && <label htmlFor={inputId} className="text-sm font-medium text-gray-700">
        {label}{required && <span className="ml-1 text-red-500">*</span>}
      </label>}
      <div className={`flex items-center gap-2 rounded-lg border bg-white px-3 transition focus-within:ring-2 ${error ? "border-red-500 focus-within:ring-red-500/20" : "border-gray-200 focus-within:border-emerald-500 focus-within:ring-emerald-500/20"} ${sizes[size]} ${disabled ? "cursor-not-allowed bg-gray-50 opacity-60" : ""}`}>
        {leftIcon && <span className="shrink-0 text-gray-400">{leftIcon}</span>}
        <input
          id={inputId}
          required={required}
          disabled={disabled}
          aria-invalid={!!error}
          aria-describedby={messageId}
          className={`h-full min-w-0 w-full bg-transparent text-gray-800 outline-none placeholder:text-gray-400 disabled:cursor-not-allowed ${className}`}
          {...props}
        />
        {rightIcon && <span className="shrink-0 text-gray-400">{rightIcon}</span>}
      </div>
      {error ? <p id={messageId} role="alert" className="text-xs text-red-600">{error}</p>
        : helperText ? <p id={messageId} className="text-xs text-gray-500">{helperText}</p> : null}
    </div>
  );
}
