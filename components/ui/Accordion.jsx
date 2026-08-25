"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function AccordionItem({
  title,
  children,
  isOpen,
  onToggle,
  id,
  index,
}) {
  return (
    <div className="border-b border-[#1A1A1A]/10 last:border-b-0 py-4 transition-colors">
      <button
        type="button"
        id={`accordion-header-${id || index}`}
        aria-expanded={isOpen}
        aria-controls={`accordion-content-${id || index}`}
        onClick={onToggle}
        className="w-full flex items-center justify-between text-left gap-4 group py-2 focus:outline-none cursor-pointer"
      >
        <span className="font-semibold text-lg sm:text-xl text-[#1A1A1A] group-hover:text-[#E31E24] transition-colors leading-snug">
          {title}
        </span>
        <div
          className={cn(
            "w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 border border-[#1A1A1A]/10 group-hover:border-[#E31E24]/30",
            isOpen
              ? "bg-brand-gradient text-white rotate-180 border-transparent shadow-sm"
              : "bg-[#F7F7F8] text-[#5B5B63] group-hover:bg-[#F7941D]/10 group-hover:text-[#E31E24]"
          )}
        >
          <ChevronDown className="w-4 h-4" />
        </div>
      </button>

      <div
        id={`accordion-content-${id || index}`}
        role="region"
        aria-labelledby={`accordion-header-${id || index}`}
        className={cn(
          "grid transition-all duration-300 ease-in-out",
          isOpen ? "grid-rows-[1fr] opacity-100 mt-2" : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden">
          <p className="text-[#5B5B63] text-base leading-relaxed pr-8 pb-3">
            {children}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Accordion({ items = [], allowMultiple = false, className = "" }) {
  const [openIndexes, setOpenIndexes] = useState([0]);

  const toggleIndex = (idx) => {
    if (allowMultiple) {
      setOpenIndexes((prev) =>
        prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
      );
    } else {
      setOpenIndexes((prev) => (prev.includes(idx) ? [] : [idx]));
    }
  };

  return (
    <div className={cn("divide-y divide-[#1A1A1A]/8", className)}>
      {items.map((item, idx) => (
        <AccordionItem
          key={item.id || idx}
          index={idx}
          id={item.id}
          title={item.question}
          isOpen={openIndexes.includes(idx)}
          onToggle={() => toggleIndex(idx)}
        >
          {item.answer}
        </AccordionItem>
      ))}
    </div>
  );
}
