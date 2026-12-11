import type { InputHTMLAttributes, ReactNode } from "react";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: ReactNode;
  helperText?: string;
}

export default function Checkbox({ label, helperText, className = "", id, ...props }: CheckboxProps) {
  return (
    <label htmlFor={id} className="inline-flex cursor-pointer items-start gap-2.5">
      <input id={id} type="checkbox" className={`mt-0.5 h-4 w-4 rounded border-gray-300 text-emerald-600 accent-emerald-600 focus:ring-emerald-500 disabled:cursor-not-allowed ${className}`} {...props} />
      <span className="flex flex-col gap-0.5">
        {label && <span className="text-sm text-gray-700">{label}</span>}
        {helperText && <span className="text-xs text-gray-500">{helperText}</span>}
      </span>
    </label>
  );
}
