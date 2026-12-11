import type { HTMLAttributes, ReactNode } from "react";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  title?: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  padding?: "sm" | "md" | "lg" | "none";
}

const paddings = { none: "p-0", sm: "p-3", md: "p-5", lg: "p-6" };

export default function Card({ title, description, action, padding = "md", className = "", children, ...props }: CardProps) {
  return (
    <section className={`rounded-xl border border-gray-200 bg-white shadow-sm ${className}`} {...props}>
      {(title || description || action) && <header className={`flex items-start justify-between gap-4 ${padding === "none" ? "p-5 pb-0" : paddings[padding] + " pb-0"}`}>
        <div className="min-w-0">
          {title && <h3 className="text-base font-semibold text-gray-900">{title}</h3>}
          {description && <p className="mt-1 text-sm text-gray-500">{description}</p>}
        </div>
        {action}
      </header>}
      <div className={paddings[padding]}>{children}</div>
    </section>
  );
}
