"use client";

import React, { useState } from "react";
import {
  Search,
  Languages,
  Calculator,
  UploadCloud,
  RefreshCw,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Database,
  ArrowRightCircle,
  Terminal,
} from "lucide-react";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";

export default function FeaturedSpotlight({ onOpenDemo }) {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: 1,
      title: "1688 Product Search",
      subtitle: "Live API Data Pull",
      icon: Search,
      codeSnippet: `GET /api/v2/1688/item_search?keyword=industrial_led\nStatus: 200 OK [Response: 18ms]\nPayload: 48 items synchronized with image CDN.`,
      description:
        "Connect directly to 1688.com wholesale feed. Query by image URL, product keyword, or direct seller link.",
      tags: ["Direct API Feed", "Image Search", "Wholesale Tier Pricing"],
    },
    {
      id: 2,
      title: "Auto Translation Engine",
      subtitle: "CN → EN / BN Conversion",
      icon: Languages,
      codeSnippet: `TRANSFORM: "100W大功率防水LED泛光灯 (IP66)"\n→ EN: "100W High-Power Waterproof LED Floodlight (IP66)"\n→ BN: "১০০ ওয়াট ওয়াটারপ্রুফ এলইডি ফ্লাডলাইট"`,
      description:
        "Specialized localized AI parser translates Chinese titles, color variants, specs, and packaging dimensions without mangling terminology.",
      tags: ["Specification Normalization", "Variant Extraction", "Bangla / English"],
    },
    {
      id: 3,
      title: "Margin & Pricing Calculator",
      subtitle: "Weight-Based Cost Formulas",
      icon: Calculator,
      codeSnippet: `CALCULATE landed_cost:\n  base_price_rmb = 32.50 RMB\n  exchange_rate  = 16.85 BDT/RMB\n  air_freight_cbm = 650 BDT/kg\n  markup_margin  = 28%\n  final_retail_price = 1,480 BDT`,
      description:
        "Dynamically factors in gross weight vs volumetric weight, live exchange rates, import tariffs, and your custom profit margins.",
      tags: ["Dynamic CBM / KG", "Multi-Tier Currency", "Automated Margin Rules"],
    },
    {
      id: 4,
      title: "Catalog Publishing",
      subtitle: "One-Click Storefront Sync",
      icon: UploadCloud,
      codeSnippet: `POST /api/storefront/catalog/publish\nSuccess: 1 SKU published to online storefront.\nCDN Images Optimized (WebP) & High-Resolution Galleries attached.`,
      description:
        "Publishes high-res WebP compressed galleries, clean HTML descriptions, and inventory SKUs straight into your customer-facing portal.",
      tags: ["Instant WebP Optimization", "Multi-Warehouse Barcodes", "SEO URL Generation"],
    },
    {
      id: 5,
      title: "Order → Supplier Bridge",
      subtitle: "Automated Order Routing",
      icon: RefreshCw,
      codeSnippet: `EVENT order.placed:\n  Client paid via bKash Tokenized\n  Auto-dispatching PO to China Sourcing Agent\n  Tracking Barcode Assigned: [CN-BD-890214]`,
      description:
        "When an end-user checks out, the system automatically routes purchase orders to your China agent with barcode tracking tags.",
      tags: ["Guangzhou Warehouse Intake", "Dhaka Clearing Sync", "SMS Telemetry"],
    },
  ];

  const current = steps[activeStep];

  return (
    <section id="spotlight" className="py-16 sm:py-20 lg:py-28 bg-white relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-gradient-to-l from-[#F7941D]/10 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div data-section-header className="max-w-3xl mb-10 sm:mb-12">
          <Badge variant="brand" className="mb-3">
            Featured Pipeline
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1A1A1A] tracking-tight leading-tight mb-4">
            1688 API Sourcing —{" "}
            <span className="text-brand-gradient">
              From Product Discovery to Storefront in Minutes
            </span>
          </h2>
          <p className="text-base sm:text-lg text-[#5B5B63] leading-relaxed">
            Connect directly to China&apos;s largest wholesale marketplace. Automate what used to take your team days: product discovery, translation, pricing, and catalog publishing — all in a single seamless workflow.
          </p>
        </div>

        {/* Interactive Step-by-Step Architecture Pipeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: 5 Pipeline Steps List */}
          <div data-reveal-left className="lg:col-span-5 space-y-2.5 sm:space-y-3">
            {steps.map((step, idx) => {
              const StepIcon = step.icon;
              const isSelected = activeStep === idx;

              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`w-full text-left p-4 sm:p-5 rounded-2xl transition-all duration-200 border cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? "bg-[#1A1A1A] text-white border-black shadow-lg scale-[1.02]"
                      : "bg-[#F7F7F8] hover:bg-white text-[#1A1A1A] border-[#1A1A1A]/8 hover:border-[#F7941D]/30"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 ${
                        isSelected
                          ? "bg-brand-gradient text-white shadow-sm"
                          : "bg-white text-[#5B5B63] border border-[#1A1A1A]/10"
                      }`}
                    >
                      {step.id}
                    </div>
                    <div>
                      <h4
                        className={`text-sm sm:text-base font-bold ${
                          isSelected ? "text-white" : "text-[#1A1A1A]"
                        }`}
                      >
                        {step.title}
                      </h4>
                      <p
                        className={`text-xs ${
                          isSelected ? "text-white/70" : "text-[#5B5B63]"
                        }`}
                      >
                        {step.subtitle}
                      </p>
                    </div>
                  </div>

                  <ArrowRight
                    className={`w-5 h-5 shrink-0 transition-transform ${
                      isSelected
                        ? "text-[#F7941D] translate-x-1"
                        : "text-[#5B5B63]/40"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Column: Interactive Pipeline Visualizer Console */}
          <div data-reveal-right className="lg:col-span-7">
            <Card
              hover={false}
              className="bg-[#1A1A1A] text-white border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden"
            >
              {/* Console Header */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#E31E24]" />
                  <div className="w-3 h-3 rounded-full bg-[#F7941D]" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="ml-3 text-xs font-mono text-white/50">
                    pipeline_stage_{current.id}.sh
                  </span>
                </div>
                <Badge variant="brand" size="sm">
                  ACTIVE STAGE {current.id} / 5
                </Badge>
              </div>

              {/* Title & Description */}
              <div className="mb-6">
                <div className="flex items-center gap-2 text-xs font-mono text-[#F7941D] mb-1">
                  <Terminal className="w-4 h-4" />
                  <span>STEP {current.id}: {current.subtitle}</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  {current.title}
                </h3>
                <p className="text-sm text-white/70 leading-relaxed">
                  {current.description}
                </p>
              </div>

              {/* Live Mock Execution Console */}
              <div className="bg-black/70 rounded-xl p-4 sm:p-5 font-mono text-xs text-emerald-400 border border-white/10 mb-6 overflow-x-auto whitespace-pre-wrap leading-relaxed">
                {current.codeSnippet}
              </div>

              {/* Tags / Badges */}
              <div className="flex flex-wrap gap-2 mb-8">
                {current.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-xs px-3 py-1 bg-white/10 text-white/90 rounded-full font-medium border border-white/5 flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#F7941D]" />
                    {tag}
                  </span>
                ))}
              </div>

              {/* Bottom Actions */}
              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-white/50 font-mono">
                  Engine: Next.js + Node microservice API bridge
                </div>
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => onOpenDemo("1688-sourcing")}
                  icon={ArrowRight}
                  className="w-full sm:w-auto"
                >
                  View Full Platform Details
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
