import React from "react";
import { cn } from "@/lib/utils";

export default function Card({
  children,
  className = "",
  hover = true,
  variant = "default",
  ...props
}) {
  const baseStyles = "rounded-2xl transition-all duration-300 relative overflow-hidden";

  const variantStyles = {
    default: "bg-white border border-[#1A1A1A]/8 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)]",
    flat: "bg-[#F7F7F8] border border-transparent",
    glass: "glass-card shadow-sm",
    gradientBorder:
      "bg-white relative before:absolute before:inset-0 before:p-[1px] before:bg-gradient-to-br before:from-[#F7941D]/30 before:to-[#E31E24]/30 before:rounded-2xl before:-z-10",
    dark: "bg-[#1A1A1A] text-white border border-white/10 shadow-xl",
  };

  const hoverStyles = hover ? "card-hover-lift" : "";

  return (
    <div
      className={cn(baseStyles, variantStyles[variant], hoverStyles, className)}
      {...props}
    >
      {children}
    </div>
  );
}
