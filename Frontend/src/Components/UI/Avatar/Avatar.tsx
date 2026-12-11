import type { ImgHTMLAttributes } from "react";

export interface AvatarProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, "alt"> {
  name: string;
  size?: "sm" | "md" | "lg" | "xl";
  alt?: string;
}

const sizes = { sm: "h-7 w-7 text-xs", md: "h-9 w-9 text-sm", lg: "h-11 w-11 text-base", xl: "h-14 w-14 text-lg" };

export default function Avatar({ name, size = "md", src, alt, className = "", ...props }: AvatarProps) {
  const initials = name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("");
  return src
    ? <img src={src} alt={alt ?? name} className={`inline-flex rounded-full object-cover ${sizes[size]} ${className}`} {...props} />
    : <span role="img" aria-label={alt ?? name} className={`inline-flex shrink-0 items-center justify-center rounded-full bg-emerald-100 font-semibold text-emerald-700 ${sizes[size]} ${className}`}>{initials || "?"}</span>;
}
