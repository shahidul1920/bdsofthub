"use client";

import React from "react";
import { Cpu, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import { techStackData } from "@/data/techStack";

export default function TechStackSection() {
  return (
    <section id="tech-stack" className="py-16 sm:py-20 lg:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div data-section-header className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <Badge variant="brand" className="mb-3">
            {techStackData.eyebrow}
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1A1A1A] tracking-tight leading-tight mb-4">
            {techStackData.heading}
          </h2>
          <p className="text-base sm:text-lg text-[#5B5B63] leading-relaxed">
            {techStackData.subheading}
          </p>
        </div>

        {/* Tech Stack Chips & Cards */}
        <div data-animate-cards className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
          {techStackData.stacks.map((tech, idx) => (
            <Card
              key={idx}
              data-card
              className="p-5 sm:p-6 bg-[#F7F7F8] hover:bg-white border border-[#1A1A1A]/5 hover:border-[#F7941D]/30 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold font-mono px-3 py-1 bg-white text-[#1A1A1A] rounded-full border border-[#1A1A1A]/10 shadow-2xs">
                  {tech.badge}
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
              </div>
              <h3 className="text-lg font-bold text-[#1A1A1A] mb-1">
                {tech.name}
              </h3>
              <div className="text-xs font-semibold text-[#E31E24] mb-3">
                {tech.role}
              </div>
              <p className="text-xs sm:text-sm text-[#5B5B63] leading-relaxed">
                {tech.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
