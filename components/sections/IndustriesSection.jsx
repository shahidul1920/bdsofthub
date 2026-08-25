"use client";

import React, { useState } from "react";
import {
  Boxes,
  Ship,
  Building2,
  Landmark,
  Store,
  Factory,
  CheckCircle2,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import { industriesData } from "@/data/industries";

const iconMap = {
  Boxes: Boxes,
  Ship: Ship,
  Building2: Building2,
  Landmark: Landmark,
  Store: Store,
  Factory: Factory,
};

export default function IndustriesSection({ onOpenDemo }) {
  const [selectedIndustry, setSelectedIndustry] = useState(industriesData[0].id);

  const active =
    industriesData.find((i) => i.id === selectedIndustry) || industriesData[0];
  const ActiveIcon = iconMap[active.icon] || Boxes;

  return (
    <section id="industries" className="py-16 sm:py-20 lg:py-28 bg-[#F7F7F8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div data-section-header className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <Badge variant="brand" className="mb-3">
            Targeted Domains
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1A1A1A] tracking-tight leading-tight mb-4">
            Industries We Build For
          </h2>
          <p className="text-base sm:text-lg text-[#5B5B63] leading-relaxed">
            We don&apos;t build generic websites. We build sector-specific platforms configured for your industry&apos;s operational patterns, compliance needs, and growth trajectory.
          </p>
        </div>

        {/* Industry Domain Selector Tabs - Full container width, left-aligned, no scrollbar */}
        <div data-reveal className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-2.5 max-w-5xl mx-auto mb-8 sm:mb-10 w-full">
          {industriesData.map((ind) => {
            const Icon = iconMap[ind.icon] || Boxes;
            const isSelected = selectedIndustry === ind.id;

            return (
              <button
                key={ind.id}
                type="button"
                onClick={() => setSelectedIndustry(ind.id)}
                className={`w-full flex items-center justify-start gap-2.5 p-3 sm:px-3.5 sm:py-3.5 rounded-xl sm:rounded-2xl text-xs sm:text-[13px] font-semibold tracking-normal transition-all cursor-pointer text-left leading-snug ${
                  isSelected
                    ? "bg-[#1A1A1A] text-white shadow-md scale-[1.02] border border-black"
                    : "bg-white text-[#5B5B63] hover:text-[#1A1A1A] border border-[#1A1A1A]/8 hover:border-[#F7941D]/40"
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isSelected ? "text-[#F7941D]" : "text-[#5B5B63]"
                  }`}
                />
                <span className="line-clamp-2">{ind.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Industry Showcase Card */}
        <div className="max-w-5xl mx-auto">
          <Card data-reveal-scale className="p-6 sm:p-8 lg:p-12 bg-white border border-[#1A1A1A]/10 shadow-xl rounded-2xl sm:rounded-3xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Details */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-brand-gradient-subtle flex items-center justify-center text-[#E31E24] border border-[#F7941D]/20 shadow-xs">
                    <ActiveIcon className="w-7 h-7" />
                  </div>
                  <div>
                    <Badge variant="brand" size="sm" className="mb-1">
                      {active.tag}
                    </Badge>
                    <h3 className="text-2xl sm:text-3xl font-bold text-[#1A1A1A]">
                      {active.title}
                    </h3>
                  </div>
                </div>

                <p className="text-base text-[#5B5B63] leading-relaxed">
                  {active.description}
                </p>

                {/* Core Capabilities */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-3">
                    Core Operational Capabilities
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {active.capabilities.map((cap, cIdx) => (
                      <div
                        key={cIdx}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[#1A1A1A] bg-[#F7F7F8] p-3 rounded-xl border border-[#1A1A1A]/5"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#E31E24] shrink-0 mt-0.5" />
                        <span className="font-medium">{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Performance Highlight Card */}
              <div className="lg:col-span-5 flex flex-col justify-center">
                <div className="bg-gradient-to-br from-[#1A1A1A] to-[#252528] text-white p-6 sm:p-8 rounded-2xl shadow-lg border border-white/10 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gradient opacity-10 rounded-full blur-2xl" />

                  <div className="flex items-center gap-2 text-xs font-mono text-[#F7941D] mb-4">
                    <TrendingUp className="w-4 h-4" />
                    <span>ENGINEERED IMPACT</span>
                  </div>

                  <div className="text-3xl sm:text-4xl font-extrabold text-brand-gradient mb-2">
                    {active.metric}
                  </div>
                  <p className="text-xs text-white/70 leading-relaxed mb-6">
                    Measured across high-volume production deployments with automated error isolation.
                  </p>

                  <Button
                    variant="primary"
                    size="md"
                    onClick={() => onOpenDemo(active.id)}
                    icon={ArrowRight}
                    className="w-full"
                  >
                    Build for {active.title}
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
