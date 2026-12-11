import { useState, type ReactNode } from "react";

export interface TabItem {
  label: string;
  value: string;
  content: ReactNode;
  disabled?: boolean;
}
export interface TabsProps {
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
}

export default function Tabs({ items, value, defaultValue, onChange }: TabsProps) {
  const [internalValue, setInternalValue] = useState(defaultValue ?? items[0]?.value ?? "");
  const active = value ?? internalValue;
  const select = (next: string) => { if (value === undefined) setInternalValue(next); onChange?.(next); };
  const activeItem = items.find((item) => item.value === active);
  return <div>
    <div role="tablist" className="flex gap-1 overflow-x-auto border-b border-gray-200">
      {items.map((item) => <button key={item.value} type="button" role="tab" aria-selected={active === item.value} disabled={item.disabled} onClick={() => select(item.value)}
        className={`whitespace-nowrap border-b-2 px-3 py-2.5 text-sm font-medium transition ${active === item.value ? "border-emerald-600 text-emerald-700" : "border-transparent text-gray-500 hover:text-gray-800"} disabled:opacity-40`}>
        {item.label}
      </button>)}
    </div>
    <div role="tabpanel" className="pt-4">{activeItem?.content}</div>
  </div>;
}
