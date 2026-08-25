"use client";

import React from "react";
import {
  Globe2,
  Truck,
  ShoppingBag,
  Sparkles,
  UtensilsCrossed,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Layers,
} from "lucide-react";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import { productsData } from "@/data/products";

const iconMap = {
  Globe2: Globe2,
  Truck: Truck,
  ShoppingBag: ShoppingBag,
  Sparkles: Sparkles,
  UtensilsCrossed: UtensilsCrossed,
};

export default function ProductsSection({ onSelectProduct, onOpenDemo }) {
  return (
    <section id="products" className="py-16 sm:py-20 lg:py-28 bg-[#F7F7F8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div data-section-header className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <Badge variant="brand" className="mb-3">
            Our Product Suite
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1A1A1A] tracking-tight leading-tight mb-4">
            Five Specialized Platforms.{" "}
            <span className="text-brand-gradient">Zero Generic Templates.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#5B5B63] leading-relaxed">
            Purpose-built software systems designed to automate operations, control supply chains, and scale digital revenue — built for how your business actually works, not a one-size-fits-all theme.
          </p>
        </div>

        {/* Products Grid */}
        <div data-animate-cards className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7">
          {productsData.map((product, idx) => {
            const Icon = iconMap[product.icon] || Layers;
            const isFeatured = idx === 0 || idx === 3;

            return (
              <Card
                key={product.id}
                data-card
                className={`p-5 sm:p-7 flex flex-col justify-between h-full bg-white border border-[#1A1A1A]/6 hover:border-[#F7941D]/35 ${
                  isFeatured ? "md:col-span-1" : ""
                }`}
              >
                <div>
                  {/* Card Top: Icon & Badge */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-brand-gradient-subtle flex items-center justify-center text-[#E31E24] border border-[#F7941D]/20 shadow-xs">
                      <Icon className="w-6 h-6" />
                    </div>
                    <Badge variant="gray" size="sm">
                      {product.category}
                    </Badge>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-xl sm:text-2xl font-bold text-[#1A1A1A] mb-3 leading-snug">
                    {product.title}
                  </h3>
                  <p className="text-sm text-[#5B5B63] leading-relaxed mb-6">
                    {product.shortDescription}
                  </p>

                  {/* Key Features List */}
                  <div className="space-y-2.5 mb-8">
                    {product.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#1A1A1A]">
                        <CheckCircle2 className="w-4 h-4 text-[#E31E24] shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Actions */}
                <div className="pt-5 border-t border-[#1A1A1A]/8 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="text-xs sm:text-sm font-bold text-[#1A1A1A] hover:text-[#E31E24] flex items-center gap-1.5 transition-colors cursor-pointer group"
                  >
                    <span>Architecture Specs</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>

                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => onOpenDemo(product.id)}
                    className="text-xs px-3.5 py-1.5"
                  >
                    Demo
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
