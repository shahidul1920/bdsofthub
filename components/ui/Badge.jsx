import React from "react";
import { cn } from "@/lib/utils";

export default function Badge({
  children,
  variant = "brand",
  size = "md",
  className = "",
  icon: Icon,
}) {
  const baseStyles =
    "inline-flex items-center gap-1.5 font-bold uppercase tracking-widest transition-colors";

  const sizeStyles = {
    sm: "text-[10px] px-2.5 py-0.5 rounded-full",
    md: "text-xs px-3 py-1 rounded-full",
    lg: "text-sm px-4 py-1.5 rounded-full",
  };

  const variantStyles = {
    brand:
      "bg-gradient-to-r from-[#F7941D]/10 to-[#E31E24]/10 text-[#E31E24] border border-[#F7941D]/30",
    gradient:
      "bg-brand-gradient text-white shadow-sm font-semibold",
    dark:
      "bg-[#1A1A1A] text-white",
    gray:
      "bg-[#F7F7F8] text-[#5B5B63] border border-[#E5E7EB]",
    outline:
      "border border-[#1A1A1A]/20 text-[#1A1A1A] bg-transparent",
    success:
      "bg-emerald-50 text-emerald-700 border border-emerald-200",
  };

  return (
    <span
      className={cn(
        baseStyles,
        sizeStyles[size],
        variantStyles[variant],
        className
      )}
    >
      {Icon && <Icon className="w-3.5 h-3.5 shrink-0" />}
      {children}
    </span>
  );
}
