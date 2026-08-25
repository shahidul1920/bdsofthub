"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, ArrowRight, Sparkles, PhoneCall } from "lucide-react";
import Button from "@/components/ui/Button";
import { siteConfig } from "@/data/siteConfig";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { cn } from "@/lib/utils";

export default function Navbar({ onOpenDemo }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const sectionIds = ["products", "spotlight", "industries", "why-us", "process", "faq", "contact"];
  const activeSection = useScrollSpy(sectionIds, 120);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
        scrolled
          ? "glass-nav py-3 shadow-[0_4px_24px_rgba(0,0,0,0.06)]"
          : "bg-white/90 backdrop-blur-md py-4 sm:py-5 border-b border-[#1A1A1A]/5"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#"
            className="flex items-center gap-3 group focus:outline-none"
            aria-label="Bdsofthub Home"
          >
            <div className="relative h-9 sm:h-10 w-auto flex items-center">
              <Image
                src="/bdsofthub.png"
                alt="Bdsofthub Logo"
                width={200}
                height={48}
                priority
                className="h-8 sm:h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
              />
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#F7F7F8]/80 p-1.5 rounded-full border border-[#1A1A1A]/8 shadow-inner">
            {siteConfig.navLinks.map((link) => {
              const targetId = link.href.replace("#", "");
              const isActive = activeSection === targetId;

              return (
                <a
                  key={link.label}
                  href={link.href}
                  className={cn(
                    "text-xs font-semibold px-4 py-2 rounded-full transition-all duration-200 uppercase tracking-wider",
                    isActive
                      ? "bg-white text-[#E31E24] shadow-sm font-bold border border-[#F7941D]/20"
                      : "text-[#5B5B63] hover:text-[#1A1A1A] hover:bg-white/60"
                  )}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA & Contact Indicator */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+8801711994608"
              className="text-xs font-medium text-[#5B5B63] hover:text-[#E31E24] flex items-center gap-1.5 px-3 py-2 rounded-full hover:bg-[#F7F7F8] transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#F7941D]" />
              <span className="font-semibold">+880 1711 994608</span>
            </a>

            <Button
              variant="primary"
              size="sm"
              onClick={() => onOpenDemo()}
              icon={ArrowRight}
            >
              Request a Demo
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <Button
              variant="primary"
              size="sm"
              onClick={() => onOpenDemo()}
              className="text-xs px-3 py-1.5"
            >
              Demo
            </Button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="p-2 rounded-xl text-[#1A1A1A] hover:bg-[#F7F7F8] focus:outline-none cursor-pointer border border-[#1A1A1A]/10"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[60px] bg-white border-b border-[#1A1A1A]/10 shadow-2xl p-6 animate-in slide-in-from-top-4 duration-200 z-50 max-h-[calc(100vh-70px)] overflow-y-auto">
          <div className="flex flex-col gap-2">
            <div className="text-[11px] font-bold text-[#5B5B63] uppercase tracking-widest px-3 mb-1">
              Navigation
            </div>
            {siteConfig.navLinks.map((link) => {
              const targetId = link.href.replace("#", "");
              const isActive = activeSection === targetId;

              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={closeMobileMenu}
                  className={cn(
                    "flex items-center justify-between px-4 py-3 rounded-xl text-base font-semibold transition-colors",
                    isActive
                      ? "bg-brand-gradient-subtle text-[#E31E24] border border-[#F7941D]/30"
                      : "text-[#1A1A1A] hover:bg-[#F7F7F8]"
                  )}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-brand-gradient" />
                  )}
                </a>
              );
            })}

            <div className="pt-4 mt-2 border-t border-[#1A1A1A]/10 flex flex-col gap-3">
              <a
                href="tel:+8801711994608"
                className="text-sm font-semibold text-[#5B5B63] flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F7F7F8]"
              >
                <PhoneCall className="w-4 h-4 text-[#F7941D]" />
                <span>+880 1711 994608</span>
              </a>

              <Button
                variant="primary"
                size="lg"
                onClick={() => {
                  closeMobileMenu();
                  onOpenDemo();
                }}
                icon={ArrowRight}
                className="w-full"
              >
                Request a Demo
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
