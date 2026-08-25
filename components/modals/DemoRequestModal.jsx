"use client";

import React, { useState, useEffect } from "react";
import { X, CheckCircle2, ArrowRight, ShieldCheck, Sparkles, Send } from "lucide-react";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { productsData } from "@/data/products";

export default function DemoRequestModal({ isOpen, onClose, defaultProduct = "" }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    product: defaultProduct || "1688-sourcing",
    timeline: "immediate",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (defaultProduct) {
      setFormData((prev) => ({ ...prev, product: defaultProduct }));
    }
  }, [defaultProduct]);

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

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate submission to team
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 900);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      product: "1688-sourcing",
      timeline: "immediate",
      message: "",
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-[#1A1A1A]/10 overflow-hidden max-h-[92vh] flex flex-col animate-in zoom-in-95 duration-200"
      >
        {/* Header Ribbon */}
        <div className="bg-brand-gradient h-2 w-full shrink-0" />

        {/* Modal Close Button */}
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#F7F7F8] hover:bg-[#EBEBEF] text-[#5B5B63] hover:text-[#1A1A1A] flex items-center justify-center transition-colors cursor-pointer z-10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 sm:p-8 overflow-y-auto">
          {isSubmitted ? (
            <div className="py-8 text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4 border border-emerald-200 shadow-sm animate-bounce">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <Badge variant="brand" className="mb-3">
                REQUEST RECEIVED
              </Badge>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1A1A1A] mb-2">
                We'll Be In Touch Shortly
              </h3>
              <p className="text-[#5B5B63] max-w-md mb-6 leading-relaxed">
                Thank you, <span className="font-semibold text-[#1A1A1A]">{formData.name || "there"}</span>. Our senior technical leads at Bdsofthub will review your platform requirements and reach out via email/phone within 4 business hours.
              </p>
              <div className="bg-[#F7F7F8] rounded-2xl p-4 w-full max-w-md text-left mb-6 border border-[#1A1A1A]/5 text-sm space-y-2">
                <div className="flex justify-between">
                  <span className="text-[#5B5B63]">Platform:</span>
                  <span className="font-semibold text-[#1A1A1A]">
                    {productsData.find((p) => p.id === formData.product)?.title || formData.product}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#5B5B63]">Timeline:</span>
                  <span className="font-semibold text-[#1A1A1A] capitalize">{formData.timeline}</span>
                </div>
                {formData.email && (
                  <div className="flex justify-between">
                    <span className="text-[#5B5B63]">Contact Email:</span>
                    <span className="font-semibold text-[#1A1A1A]">{formData.email}</span>
                  </div>
                )}
              </div>
              <Button variant="primary" onClick={handleReset}>
                Done & Return to Site
              </Button>
            </div>
          ) : (
            <>
              <div className="mb-6 pr-8">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="brand" size="sm">
                    SOFTWARE DEVELOPMENT FARM
                  </Badge>
                </div>
                <h2 id="demo-modal-title" className="text-2xl sm:text-3xl font-bold text-[#1A1A1A]">
                  Request a Platform Demo & Architecture Plan
                </h2>
                <p className="text-sm text-[#5B5B63] mt-1.5">
                  Discuss your operational workflows directly with our system architects. No generic sales pitch — just engineering solutions.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#1A1A1A] uppercase tracking-wider mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Tanvir Ahmed"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#1A1A1A]/15 focus:border-[#E31E24] focus:ring-2 focus:ring-[#F7941D]/20 outline-none text-sm text-[#1A1A1A] transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1A1A1A] uppercase tracking-wider mb-1.5">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="tanvir@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#1A1A1A]/15 focus:border-[#E31E24] focus:ring-2 focus:ring-[#F7941D]/20 outline-none text-sm text-[#1A1A1A] transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#1A1A1A] uppercase tracking-wider mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+880 1700 000000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#1A1A1A]/15 focus:border-[#E31E24] focus:ring-2 focus:ring-[#F7941D]/20 outline-none text-sm text-[#1A1A1A] transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1A1A1A] uppercase tracking-wider mb-1.5">
                      Company / Business Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Apex Cargo / Urban Retail"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#1A1A1A]/15 focus:border-[#E31E24] focus:ring-2 focus:ring-[#F7941D]/20 outline-none text-sm text-[#1A1A1A] transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#1A1A1A] uppercase tracking-wider mb-1.5">
                      Platform of Interest *
                    </label>
                    <select
                      value={formData.product}
                      onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#1A1A1A]/15 focus:border-[#E31E24] focus:ring-2 focus:ring-[#F7941D]/20 outline-none text-sm text-[#1A1A1A] bg-white cursor-pointer transition-all"
                    >
                      {productsData.map((prod) => (
                        <option key={prod.id} value={prod.id}>
                          {prod.title}
                        </option>
                      ))}
                      <option value="custom-consultation">Other / Custom Enterprise Architecture</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1A1A1A] uppercase tracking-wider mb-1.5">
                      Target Deployment Timeline
                    </label>
                    <select
                      value={formData.timeline}
                      onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#1A1A1A]/15 focus:border-[#E31E24] focus:ring-2 focus:ring-[#F7941D]/20 outline-none text-sm text-[#1A1A1A] bg-white cursor-pointer transition-all"
                    >
                      <option value="immediate">Immediate (Next 2-4 weeks)</option>
                      <option value="1-3-months">1 to 3 months</option>
                      <option value="exploring">Exploratory / Planning stage</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1A1A1A] uppercase tracking-wider mb-1.5">
                    Operational Requirements / Notes
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us briefly about your current bottlenecks, required integrations, or order volumes..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#1A1A1A]/15 focus:border-[#E31E24] focus:ring-2 focus:ring-[#F7941D]/20 outline-none text-sm text-[#1A1A1A] resize-none transition-all"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs text-[#5B5B63]">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>NDA & IP protection guaranteed. No spam.</span>
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    disabled={isSubmitting}
                    icon={Send}
                    className="w-full sm:w-auto"
                  >
                    {isSubmitting ? "Submitting..." : "Submit Demo Request"}
                  </Button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
