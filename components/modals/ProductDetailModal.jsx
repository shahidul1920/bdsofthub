"use client";

import React, { useEffect } from "react";
import {
  X,
  CheckCircle2,
  Cpu,
  Clock,
  Layers,
  ArrowRight,
  Sparkles,
  Server,
  Zap,
} from "lucide-react";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

export default function ProductDetailModal({ product, isOpen, onClose, onOpenDemo }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !product) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-[#1A1A1A]/10 overflow-hidden max-h-[92vh] flex flex-col animate-in zoom-in-95 duration-200"
      >
        {/* Top Header Bar */}
        <div className="bg-brand-gradient h-2.5 w-full shrink-0" />

        {/* Modal Close Button */}
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#F7F7F8] hover:bg-[#EBEBEF] text-[#5B5B63] hover:text-[#1A1A1A] flex items-center justify-center transition-colors cursor-pointer z-10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          {/* Header */}
          <div className="pr-8">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <Badge variant="brand">{product.category}</Badge>
              <Badge variant="gray">{product.badge}</Badge>
            </div>
            <h2 id="product-modal-title" className="text-2xl sm:text-3xl font-bold text-[#1A1A1A]">
              {product.title}
            </h2>
            <p className="text-base text-[#5B5B63] mt-2 leading-relaxed">
              {product.overview}
            </p>
          </div>

          {/* Key Metrics / Specs Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#F7F7F8] p-4 rounded-2xl border border-[#1A1A1A]/5">
            <div>
              <div className="flex items-center gap-1.5 text-xs text-[#5B5B63] mb-1 font-medium">
                <Clock className="w-3.5 h-3.5 text-[#F7941D]" />
                <span>Timeline</span>
              </div>
              <div className="font-bold text-sm text-[#1A1A1A]">
                {product.specs?.deliveryTime || "4 - 8 Weeks"}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-1.5 text-xs text-[#5B5B63] mb-1 font-medium">
                <Layers className="w-3.5 h-3.5 text-[#E31E24]" />
                <span>Architecture</span>
              </div>
              <div className="font-bold text-xs text-[#1A1A1A] line-clamp-1">
                {product.specs?.architecture?.split("+")[0] || "Next.js SSR"}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-1.5 text-xs text-[#5B5B63] mb-1 font-medium">
                <Server className="w-3.5 h-3.5 text-[#F7941D]" />
                <span>Capacity</span>
              </div>
              <div className="font-bold text-xs text-[#1A1A1A] line-clamp-1">
                {product.specs?.scale || "Enterprise Tier"}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-1.5 text-xs text-[#5B5B63] mb-1 font-medium">
                <Zap className="w-3.5 h-3.5 text-[#E31E24]" />
                <span>Performance</span>
              </div>
              <div className="font-bold text-xs text-emerald-600">Sub-1.2s Global</div>
            </div>
          </div>

          {/* Core Features & Capabilities */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#1A1A1A] mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#F7941D]" />
              Standard Platform Capabilities
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {product.features.map((feature, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 bg-white p-3 rounded-xl border border-[#1A1A1A]/8 shadow-xs"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#E31E24] shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-[#1A1A1A]">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Architecture Highlights */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#1A1A1A] mb-3 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-[#E31E24]" />
              Engineering & Operational Highlights
            </h4>
            <div className="space-y-2">
              {product.technicalHighlights?.map((highlight, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3 rounded-xl bg-[#F7F7F8] border border-[#1A1A1A]/5 text-sm text-[#5B5B63]"
                >
                  <span className="w-5 h-5 rounded-full bg-brand-gradient text-white flex items-center justify-center font-mono text-[10px] shrink-0 font-bold">
                    {idx + 1}
                  </span>
                  <span className="leading-snug text-[#1A1A1A]">{highlight}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Supported Integrations */}
          {product.specs?.integrations && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#5B5B63] mb-2">
                Supported Protocols & Integrations
              </h4>
              <div className="flex flex-wrap gap-2">
                {product.specs.integrations.map((item, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-3 py-1 bg-white border border-[#1A1A1A]/10 text-[#1A1A1A] rounded-full font-medium"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Action Footer */}
          <div className="pt-4 border-t border-[#1A1A1A]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-[#5B5B63]">
              Need customizations or custom microservices? We engineer custom extensions for every deployment.
            </div>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <Button variant="outline" size="md" onClick={onClose} className="w-full sm:w-auto">
                Close
              </Button>
              <Button
                variant="primary"
                size="md"
                onClick={() => {
                  onClose();
                  onOpenDemo(product.id);
                }}
                icon={ArrowRight}
                className="w-full sm:w-auto"
              >
                Request Platform Demo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
