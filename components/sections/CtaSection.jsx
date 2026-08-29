"use client";

import React from "react";
import { ArrowRight, Sparkles, Code2 } from "lucide-react";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

export default function CtaSection({ onOpenDemo }) {
  return (
    <section className="py-16 sm:py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div data-reveal-scale className="relative rounded-2xl sm:rounded-3xl bg-[#1A1A1A] p-8 sm:p-12 lg:p-20 text-center text-white overflow-hidden shadow-2xl border border-white/10">
          {/* Ambient Accent Gradients */}
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#F7941D]/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#E31E24]/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto">
            <div className="inline-flex items-center justify-center mb-6">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F7941D] bg-white/10 px-4 py-1.5 rounded-full border border-white/15">
                Ready to scale?
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight mb-6">
              Let&apos;s Build Your Next{" "}
              <span className="text-brand-gradient">Digital System</span>
            </h2>

            <p className="text-base sm:text-lg text-white/75 leading-relaxed mb-10">
              Partner with BdsoftHub, your software development farm, to engineer automated sourcing portals, shipping systems, and e-commerce platforms tailored precisely to your operational workflow.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                variant="primary"
                size="lg"
                onClick={() => onOpenDemo()}
                icon={ArrowRight}
                className="w-full sm:w-auto shadow-xl"
              >
                Let&apos;s Collaborate
              </Button>
              <Button
                variant="outline"
                size="lg"
                href="#products"
                className="w-full sm:w-auto bg-white/10 text-white border-white/20 hover:bg-white/20 hover:text-white"
              >
                Explore Products
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
