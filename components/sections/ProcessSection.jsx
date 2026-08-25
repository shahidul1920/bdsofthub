"use client";

import React from "react";
import {
  Search,
  Compass,
  LayoutTemplate,
  CodeXml,
  ShieldAlert,
  Rocket,
  HeartHandshake,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import { processData } from "@/data/process";

const iconMap = {
  Search: Search,
  Compass: Compass,
  LayoutTemplate: LayoutTemplate,
  CodeXml: CodeXml,
  ShieldAlert: ShieldAlert,
  Rocket: Rocket,
  HeartHandshake: HeartHandshake,
};

export default function ProcessSection({ onOpenDemo }) {
  return (
    <section id="process" className="py-16 sm:py-20 lg:py-28 bg-[#F7F7F8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div data-section-header className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <Badge variant="brand" className="mb-3">
            {processData.eyebrow}
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1A1A1A] tracking-tight leading-tight mb-4">
            {processData.heading}
          </h2>
          <p className="text-base sm:text-lg text-[#5B5B63] leading-relaxed">
            {processData.subheading}
          </p>
        </div>

        {/* 7-Step Horizontal / Grid Pipeline */}
        <div data-animate-cards className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6 mb-12 sm:mb-16">
          {processData.steps.map((step, idx) => {
            const Icon = iconMap[step.icon] || CodeXml;
            const isLast = idx === processData.steps.length - 1;

            return (
              <Card
                key={step.number}
                data-card
                className={`p-5 sm:p-7 bg-white border border-[#1A1A1A]/6 flex flex-col justify-between ${
                  isLast ? "md:col-span-2 lg:col-span-3 xl:col-span-1" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="w-10 h-10 rounded-xl bg-brand-gradient text-white font-mono text-sm font-bold flex items-center justify-center shadow-xs">
                      {step.number}
                    </span>
                    <div className="w-9 h-9 rounded-full bg-[#F7F7F8] flex items-center justify-center text-[#5B5B63]">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-[#1A1A1A] mb-2 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5B5B63] leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[#1A1A1A]/5 text-[11px] font-mono text-[#5B5B63]">
                  PHASE_{step.number} // AGILE SPRINT
                </div>
              </Card>
            );
          })}
        </div>

        {/* Delivery Commitment Stats & CTA */}
        <div data-reveal-scale className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 border border-[#1A1A1A]/8 shadow-lg flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 w-full lg:w-auto">
            {processData.stats.map((stat, idx) => (
              <div key={idx} className="text-center lg:text-left">
                <div className="text-2xl sm:text-3xl font-extrabold text-brand-gradient">
                  {stat.value}
                </div>
                <div className="text-xs font-semibold text-[#5B5B63] mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="shrink-0 w-full lg:w-auto text-center lg:text-right">
            <Button
              variant="primary"
              size="lg"
              onClick={() => onOpenDemo()}
              icon={ArrowRight}
              className="w-full sm:w-auto"
            >
              Let&apos;s Build Together
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
