"use client";

import React from "react";
import {
  Layers,
  ShieldCheck,
  Zap,
  SearchCheck,
  Smartphone,
  TrendingUp,
  Cpu,
  Code2,
} from "lucide-react";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import { whyChooseUsData } from "@/data/whyChooseUs";

const iconMap = {
  Layers: Layers,
  ShieldCheck: ShieldCheck,
  Zap: Zap,
  SearchCheck: SearchCheck,
  Smartphone: Smartphone,
  TrendingUp: TrendingUp,
  Cpu: Cpu,
  Code2: Code2,
};

export default function WhyChooseUsSection() {
  return (
    <section id="why-us" className="py-16 sm:py-20 lg:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div data-section-header className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <Badge variant="brand" className="mb-3">
            {whyChooseUsData.eyebrow}
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1A1A1A] tracking-tight leading-tight mb-4">
            {whyChooseUsData.heading}
          </h2>
          <p className="text-base sm:text-lg text-[#5B5B63] leading-relaxed">
            {whyChooseUsData.subheading}
          </p>
        </div>

        {/* 8-Card Grid */}
        <div data-animate-cards className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          {whyChooseUsData.features.map((feature) => {
            const Icon = iconMap[feature.icon] || Code2;

            return (
              <Card
                key={feature.id}
                data-card
                className="p-5 sm:p-6 bg-[#F7F7F8] hover:bg-white border border-[#1A1A1A]/5 hover:border-[#F7941D]/35 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-[#E31E24] shadow-xs mb-5 border border-[#1A1A1A]/8">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-[#1A1A1A] mb-2 leading-snug">
                    {feature.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5B5B63] leading-relaxed">
                    {feature.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#1A1A1A]/5 flex items-center justify-between text-[11px] font-mono text-[#5B5B63]">
                  <span>SYSTEM_CORE</span>
                  <span className="text-[#F7941D] font-bold">0{feature.id}</span>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
