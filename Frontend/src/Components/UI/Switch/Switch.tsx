import type { InputHTMLAttributes, ReactNode } from "react";

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: ReactNode;
  description?: string;
}

export default function Switch({ label, description, id, className = "", ...props }: SwitchProps) {
  return (
    <label htmlFor={id} className="inline-flex cursor-pointer items-center gap-3">
      <span className="relative inline-flex">
        <input id={id} type="checkbox" role="switch" className="peer sr-only" {...props} />
        <span className={`h-6 w-11 rounded-full bg-gray-200 transition peer-checked:bg-emerald-600 peer-focus-visible:ring-2 peer-focus-visible:ring-emerald-500/40 peer-disabled:cursor-not-allowed peer-disabled:opacity-50 after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:after:translate-x-5 ${className}`} />
      </span>
      {(label || description) && <span className="flex flex-col gap-0.5">
        {label && <span className="text-sm font-medium text-gray-700">{label}</span>}
        {description && <span className="text-xs text-gray-500">{description}</span>}
      </span>}
    </label>
  );
}
