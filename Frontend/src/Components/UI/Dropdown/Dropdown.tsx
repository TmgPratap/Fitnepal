import { useState, type ReactNode } from "react";

export interface DropdownItem {
  label: string;
  onSelect: () => void;
  disabled?: boolean;
  destructive?: boolean;
}
export interface DropdownProps {
  trigger: ReactNode;
  items: DropdownItem[];
  align?: "left" | "right";
}

export default function Dropdown({ trigger, items, align = "right" }: DropdownProps) {
  const [open, setOpen] = useState(false);
  return <div className="relative inline-block">
    <div onClick={() => setOpen((value) => !value)}>{trigger}</div>
    {open && <>
      <button aria-label="Close menu" className="fixed inset-0 z-10 cursor-default" onClick={() => setOpen(false)} />
      <div role="menu" className={`absolute z-20 mt-2 min-w-44 rounded-lg border border-gray-200 bg-white p-1 shadow-lg ${align === "right" ? "right-0" : "left-0"}`}>
        {items.map((item) => <button key={item.label} type="button" role="menuitem" disabled={item.disabled} onClick={() => { item.onSelect(); setOpen(false); }}
          className={`block w-full rounded-md px-3 py-2 text-left text-sm disabled:opacity-40 ${item.destructive ? "text-red-600 hover:bg-red-50" : "text-gray-700 hover:bg-gray-50"}`}>
          {item.label}
        </button>)}
      </div>
    </>}
  </div>;
}
