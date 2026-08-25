import React from "react";
import { cn } from "@/lib/utils";

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  href,
  type = "button",
  icon: Icon,
  iconPosition = "right",
  ...props
}) {
  const baseStyles =
    "inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer";

  const sizeStyles = {
    sm: "text-xs px-3.5 py-1.5 rounded-full gap-1.5 tracking-wide",
    md: "text-sm px-5 py-2.5 rounded-full gap-2 font-semibold tracking-wide",
    lg: "text-base px-7 py-3.5 rounded-full gap-2.5 font-semibold tracking-wide",
  };

  const variantStyles = {
    primary:
      "bg-brand-gradient text-white shadow-md hover:shadow-lg glow-pill hover:brightness-105 active:scale-[0.98] focus:ring-[#E31E24]",
    secondary:
      "bg-transparent text-[#1A1A1A] border-2 border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white active:scale-[0.98] focus:ring-[#1A1A1A]",
    outline:
      "bg-white/80 text-[#1A1A1A] border border-[#E5E7EB] hover:border-[#F7941D] hover:text-[#E31E24] shadow-sm hover:shadow active:scale-[0.98] focus:ring-[#F7941D]",
    subtle:
      "bg-[#F7F7F8] text-[#1A1A1A] hover:bg-[#EBEBEF] active:scale-[0.98] focus:ring-[#5B5B63]",
    ghost:
      "bg-transparent text-[#5B5B63] hover:text-[#1A1A1A] hover:bg-black/5 active:scale-[0.98] focus:ring-[#5B5B63]",
    dark:
      "bg-[#1A1A1A] text-white hover:bg-black active:scale-[0.98] shadow-md focus:ring-black",
  };

  const combinedClasses = cn(
    baseStyles,
    sizeStyles[size],
    variantStyles[variant],
    className
  );

  const content = (
    <>
      {Icon && iconPosition === "left" && <Icon className="w-4 h-4 shrink-0" />}
      <span>{children}</span>
      {Icon && iconPosition === "right" && <Icon className="w-4 h-4 shrink-0" />}
    </>
  );

  if (href) {
    return (
      <a href={href} className={combinedClasses} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={combinedClasses} {...props}>
      {content}
    </button>
  );
}
