"use client";

import React from "react";
import Image from "next/image";
import {
  ArrowRight,
  Sparkles,
  Code2,
  Cpu,
  ShieldCheck,
  Zap,
  Activity,
  Layers,
  CheckCircle2,
} from "lucide-react";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import { siteConfig } from "@/data/siteConfig";

export default function HeroSection({ onOpenDemo }) {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-gradient-to-b from-white via-[#F7F7F8]/60 to-white">
      {/* Background Decorative Ambient Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-tr from-[#F7941D]/12 via-[#E31E24]/8 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-40 right-0 w-[450px] h-[450px] bg-[#F7941D]/5 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-60 left-0 w-[450px] h-[450px] bg-[#E31E24]/5 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1A1A1A08_1px,transparent_1px),linear-gradient(to_bottom,#1A1A1A08_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center justify-center mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#F7941D]/30 shadow-xs hover:border-[#F7941D]/60 transition-colors">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E31E24] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-gradient"></span>
              </span>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#E31E24]">
                Software Development Farm
              </span>
            </div>
          </div>

          {/* H1 Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#1A1A1A] leading-[1.12] mb-6">
            Automate Your Operations.{" "}
            <span className="text-brand-gradient block sm:inline">
              Scale Without Limits.
            </span>
          </h1>

          {/* Sub-headline */}
          <p className="text-lg sm:text-xl text-[#5B5B63] max-w-3xl mx-auto leading-relaxed mb-10 font-normal">
            Bdsofthub builds specialized digital platforms — from automated China sourcing portals and shipping systems to branded e-commerce and restaurant operations software — designed to remove manual work and let your business run itself.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Button
              variant="primary"
              size="lg"
              onClick={() => onOpenDemo()}
              icon={ArrowRight}
              className="w-full sm:w-auto shadow-lg"
            >
              Request a Demo
            </Button>
            <Button
              variant="secondary"
              size="lg"
              href="#products"
              className="w-full sm:w-auto"
            >
              Explore Products
            </Button>
          </div>

          {/* Hero Visual Telemetry Showcase Card */}
          <div className="relative mx-auto max-w-5xl rounded-3xl p-1 sm:p-2 bg-gradient-to-b from-[#1A1A1A]/10 via-[#F7941D]/20 to-[#E31E24]/20 shadow-2xl mb-16">
            <div className="bg-[#1A1A1A] rounded-[22px] p-4 sm:p-7 text-left text-white overflow-hidden relative">
              {/* Window Controls & Title */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#E31E24]" />
                  <div className="w-3 h-3 rounded-full bg-[#F7941D]" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="ml-3 text-xs font-mono text-white/50 hidden sm:inline">
                    bdsofthub-core-engine // live telemetry
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-500/30">
                    <Activity className="w-3 h-3 animate-pulse" />
                    All Systems Operational
                  </span>
                </div>
              </div>

              {/* Grid of Micro Architectural Pipelines */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white/5 rounded-xl p-4 border border-white/10 hover:border-[#F7941D]/40 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono text-[#F7941D] uppercase tracking-wider">
                      China 1688 Bridge
                    </span>
                    <Zap className="w-4 h-4 text-[#F7941D]" />
                  </div>
                  <div className="text-sm font-semibold text-white mb-1">
                    Live SKU & Stock Sync
                  </div>
                  <div className="text-xs text-white/60">
                    Auto CN→EN translation & dual-warehouse barcode tracking active.
                  </div>
                </div>

                <div className="bg-white/5 rounded-xl p-4 border border-white/10 hover:border-[#E31E24]/40 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono text-[#E31E24] uppercase tracking-wider">
                      Logistics Manifests
                    </span>
                    <Layers className="w-4 h-4 text-[#E31E24]" />
                  </div>
                  <div className="text-sm font-semibold text-white mb-1">
                    Air & Sea Routing
                  </div>
                  <div className="text-xs text-white/60">
                    Automated customs compliance & volumetric tariff calculator.
                  </div>
                </div>

                <div className="bg-white/5 rounded-xl p-4 border border-white/10 hover:border-emerald-400/40 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider">
                      POS & E-Commerce
                    </span>
                    <Cpu className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="text-sm font-semibold text-white mb-1">
                    Sub-Second Latency
                  </div>
                  <div className="text-xs text-white/60">
                    Zero-lag thermal KOT printing & 1-page high-converting checkouts.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stat Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 pt-4">
            {siteConfig.stats.map((stat, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-5 border border-[#1A1A1A]/8 shadow-sm text-center hover:shadow-md transition-shadow"
              >
                <div className="text-3xl sm:text-4xl font-extrabold text-brand-gradient tracking-tight mb-1">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm font-medium text-[#5B5B63]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Trust Strip */}
          <div className="mt-12 text-center">
            <div className="text-xs font-bold text-[#5B5B63] uppercase tracking-[0.2em] mb-4">
              Trusted by growing businesses
            </div>
            <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 opacity-60 text-sm font-semibold text-[#1A1A1A]">
              <span className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-[#F7941D]" /> Wholesale Importers
              </span>
              <span className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#E31E24]" /> Freight Agencies
              </span>
              <span className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#F7941D]" /> D2C Retail Brands
              </span>
              <span className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-[#E31E24]" /> Hospitality Chains
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
