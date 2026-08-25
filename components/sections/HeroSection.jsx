"use client";

import React from "react";
import {
  ArrowRight,
  Code2,
  Cpu,
  ShieldCheck,
  Zap,
  Activity,
  Layers,
} from "lucide-react";
import Button from "@/components/ui/Button";
import { siteConfig } from "@/data/siteConfig";

export default function HeroSection({ onOpenDemo }) {
  return (
    <section className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-28 overflow-hidden bg-gradient-to-b from-white via-[#F7F7F8]/40 to-white">
      {/* Background Ambient Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-tr from-[#F7941D]/15 via-[#E31E24]/10 to-transparent rounded-full blur-3xl pointer-events-none z-0" />
      <div className="absolute top-40 right-0 w-[400px] h-[400px] bg-[#F7941D]/8 rounded-full blur-3xl pointer-events-none z-0" />
      <div className="absolute top-60 left-0 w-[400px] h-[400px] bg-[#E31E24]/8 rounded-full blur-3xl pointer-events-none z-0" />

      {/* 3D Animated Perspective Grid Floor with Edge Fadeout */}
      <div className="perspective-grid-container absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="animated-grid-floor-plane">
          <div className="animated-grid-floor-lines" />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          {/* Eyebrow Badge */}
          <div data-hero-badge className="inline-flex items-center justify-center mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#F7941D]/25 shadow-xs">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E31E24] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-gradient"></span>
              </span>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E31E24]">
                Software Development Farm
              </span>
            </div>
          </div>

          {/* H1 — words wrapped for GSAP stagger */}
          <h1
            data-hero-heading
            className="text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-6xl font-extrabold tracking-tight text-[#1A1A1A] leading-[1.1] mb-6"
          >
            <span className="hero-word inline-block">Automate&nbsp;</span>
            <span className="hero-word inline-block">Your&nbsp;</span>
            <span className="hero-word inline-block">Operations.</span>
            <br className="hidden sm:block" />{" "}
            <span className="hero-word inline-block text-brand-gradient">Scale&nbsp;</span>
            <span className="hero-word inline-block text-brand-gradient">Without&nbsp;</span>
            <span className="hero-word inline-block text-brand-gradient">Limits.</span>
          </h1>

          {/* Sub-headline */}
          <p
            data-hero-sub
            className="text-base sm:text-lg lg:text-xl text-[#5B5B63] max-w-2xl mx-auto leading-relaxed mb-10"
          >
            Bdsofthub builds specialized digital platforms, from automated China sourcing portals and shipping systems to real estate ERPs, investment platforms, and custom e-commerce applications, designed to remove manual work and let your business run itself.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-14 lg:mb-16">
            <div data-hero-cta>
              <Button
                variant="primary"
                size="lg"
                onClick={() => onOpenDemo()}
                icon={ArrowRight}
                className="w-full sm:w-auto shadow-lg"
              >
                Request a Demo
              </Button>
            </div>
            <div data-hero-cta>
              <Button
                variant="secondary"
                size="lg"
                href="#products"
                className="w-full sm:w-auto"
              >
                Explore Products
              </Button>
            </div>
          </div>

          {/* Hero Visual Telemetry Card */}
          <div data-hero-visual className="relative mx-auto max-w-5xl rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl mb-14 lg:mb-16 border border-[#1A1A1A]/10">
            <div className="bg-[#1A1A1A] p-4 sm:p-6 lg:p-7 text-left text-white relative">
              {/* Window Header */}
              <div className="flex items-center justify-between pb-3 sm:pb-4 border-b border-white/10 mb-4 sm:mb-6">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#E31E24]" />
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#F7941D]" />
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-emerald-500" />
                  <span className="ml-2 sm:ml-3 text-[10px] sm:text-xs font-mono text-white/40 hidden sm:inline">
                    bdsofthub-core-engine // live telemetry
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-mono text-emerald-400 bg-emerald-950/60 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full border border-emerald-500/30">
                  <Activity className="w-3 h-3 animate-pulse" />
                  <span className="hidden sm:inline">All Systems</span> Operational
                </span>
              </div>

              {/* Pipeline Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                <div className="bg-white/[0.04] rounded-xl p-3 sm:p-4 border border-white/8 hover:border-[#F7941D]/30 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] sm:text-xs font-mono text-[#F7941D] uppercase tracking-wider">
                      China 1688 Bridge
                    </span>
                    <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F7941D]" />
                  </div>
                  <div className="text-sm font-semibold text-white mb-1">
                    Live SKU &amp; Stock Sync
                  </div>
                  <div className="text-[11px] sm:text-xs text-white/50 leading-relaxed">
                    Auto CN→EN translation &amp; dual-warehouse barcode tracking.
                  </div>
                </div>

                <div className="bg-white/[0.04] rounded-xl p-3 sm:p-4 border border-white/8 hover:border-[#E31E24]/30 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] sm:text-xs font-mono text-[#E31E24] uppercase tracking-wider">
                      Logistics Manifests
                    </span>
                    <Layers className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E31E24]" />
                  </div>
                  <div className="text-sm font-semibold text-white mb-1">
                    Air &amp; Sea Routing
                  </div>
                  <div className="text-[11px] sm:text-xs text-white/50 leading-relaxed">
                    Automated customs compliance &amp; volumetric tariff calculator.
                  </div>
                </div>

                <div className="bg-white/[0.04] rounded-xl p-3 sm:p-4 border border-white/8 hover:border-emerald-400/30 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] sm:text-xs font-mono text-emerald-400 uppercase tracking-wider">
                      Real Estate &amp; FinTech
                    </span>
                    <Cpu className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400" />
                  </div>
                  <div className="text-sm font-semibold text-white mb-1">
                    Automated Portals &amp; Ledgers
                  </div>
                  <div className="text-[11px] sm:text-xs text-white/50 leading-relaxed">
                    Unit booking workflows, EMI schedules &amp; high-converting checkouts.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stat Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
            {siteConfig.stats.map((stat, idx) => (
              <div
                key={idx}
                data-hero-stat
                className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 border border-[#1A1A1A]/6 text-center hover:border-[#F7941D]/25 transition-colors"
              >
                <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-gradient tracking-tight mb-0.5">
                  {stat.value}
                </div>
                <div className="text-[11px] sm:text-xs font-medium text-[#5B5B63]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Trust Strip */}
          <div data-hero-trust className="mt-10 sm:mt-12 text-center">
            <div className="text-[10px] sm:text-xs font-bold text-[#5B5B63]/70 uppercase tracking-[0.2em] mb-3 sm:mb-4">
              Trusted by growing businesses
            </div>
            <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-10 text-[11px] sm:text-sm font-medium text-[#1A1A1A]/50">
              <span className="flex items-center gap-1.5">
                <Code2 className="w-3.5 h-3.5 text-[#F7941D]" /> Wholesale Importers
              </span>
              <span className="flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#E31E24]" /> Freight Forwarders
              </span>
              <span className="flex items-center gap-1.5 hidden sm:flex">
                <ShieldCheck className="w-3.5 h-3.5 text-[#F7941D]" /> Real Estate Developers
              </span>
              <span className="flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-[#E31E24]" /> Investment Funds
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
