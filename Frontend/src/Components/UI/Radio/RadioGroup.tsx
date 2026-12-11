import type { ReactNode } from "react";

export interface RadioOption {
  label: ReactNode;
  value: string;
  disabled?: boolean;
}
export interface RadioGroupProps {
  name: string;
  value: string;
  onChange: (value: string) => void;
  options: RadioOption[];
  label?: string;
  direction?: "vertical" | "horizontal";
}

export default function RadioGroup({ name, value, onChange, options, label, direction = "vertical" }: RadioGroupProps) {
  return (
    <fieldset className="space-y-2">
      {label && <legend className="text-sm font-medium text-gray-700">{label}</legend>}
      <div className={direction === "horizontal" ? "flex flex-wrap gap-4" : "flex flex-col gap-3"}>
        {options.map((option) => (
          <label key={option.value} className={`inline-flex items-center gap-2 text-sm text-gray-700 ${option.disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`}>
            <input type="radio" name={name} value={option.value} checked={value === option.value} disabled={option.disabled} onChange={() => onChange(option.value)} className="h-4 w-4 accent-emerald-600 focus:ring-emerald-500" />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
