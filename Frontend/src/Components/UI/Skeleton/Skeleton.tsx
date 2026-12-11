import type { HTMLAttributes } from "react";

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "text" | "circular" | "rectangular";
}

const variants = { text: "h-4 w-full rounded", circular: "h-10 w-10 rounded-full", rectangular: "h-20 w-full rounded-lg" };

export default function Skeleton({ variant = "text", className = "", ...props }: SkeletonProps) {
  return <div aria-hidden="true" className={`animate-pulse bg-gray-200 ${variants[variant]} ${className}`} {...props} />;
}
