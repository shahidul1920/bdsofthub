"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, ArrowRight, PhoneCall } from "lucide-react";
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
          ? "glass-nav py-2.5 shadow-[0_1px_12px_rgba(0,0,0,0.06)]"
          : "bg-white/95 backdrop-blur-md py-4 border-b border-[#1A1A1A]/5"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#"
            className="flex items-center shrink-0 group focus:outline-none"
            aria-label="Bdsofthub Home"
          >
            <Image
              src="/bdsofthub.png"
              alt="Bdsofthub Logo"
              width={180}
              height={42}
              priority
              className="h-7 sm:h-8 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
            />
          </a>

          {/* Desktop Navigation — clean flat links, no nested shapes */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {siteConfig.navLinks.map((link) => {
              const targetId = link.href.replace("#", "");
              const isActive = activeSection === targetId;

              return (
                <a
                  key={link.label}
                  href={link.href}
                  className={cn(
                    "relative text-[13px] font-semibold px-3.5 py-2 transition-colors duration-200",
                    isActive
                      ? "text-[#E31E24]"
                      : "text-[#5B5B63] hover:text-[#1A1A1A]"
                  )}
                >
                  {link.label}
                  {/* Active indicator — a small underline bar */}
                  <span
                    className={cn(
                      "absolute bottom-0.5 left-1/2 -translate-x-1/2 h-[2px] rounded-full bg-brand-gradient transition-all duration-300",
                      isActive ? "w-5" : "w-0"
                    )}
                  />
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA & Contact */}
          <div className="hidden lg:flex items-center gap-2">
            <a
              href="tel:+8801711994608"
              className="text-xs font-medium text-[#5B5B63] hover:text-[#E31E24] flex items-center gap-1.5 px-3 py-2 transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#F7941D]" />
              <span className="font-semibold">+880 1711 994608</span>
            </a>

            <div className="w-px h-5 bg-[#1A1A1A]/10 mx-1" />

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
              className="p-2 rounded-xl text-[#1A1A1A] hover:bg-[#F7F7F8] focus:outline-none cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={cn(
          "lg:hidden fixed inset-x-0 bg-white/98 backdrop-blur-xl border-b border-[#1A1A1A]/10 shadow-2xl z-50 transition-all duration-300 ease-out overflow-hidden",
          mobileMenuOpen
            ? "max-h-[calc(100vh-60px)] opacity-100 top-[56px]"
            : "max-h-0 opacity-0 top-[56px] pointer-events-none"
        )}
      >
        <div className="p-5 pt-6 flex flex-col gap-1">
          {siteConfig.navLinks.map((link) => {
            const targetId = link.href.replace("#", "");
            const isActive = activeSection === targetId;

            return (
              <a
                key={link.label}
                href={link.href}
                onClick={closeMobileMenu}
                className={cn(
                  "flex items-center justify-between px-4 py-3.5 rounded-xl text-[15px] font-semibold transition-all duration-200",
                  isActive
                    ? "bg-gradient-to-r from-[#F7941D]/8 to-[#E31E24]/8 text-[#E31E24]"
                    : "text-[#1A1A1A] hover:bg-[#F7F7F8] active:bg-[#F0F0F2]"
                )}
              >
                <span>{link.label}</span>
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gradient" />
                )}
              </a>
            );
          })}

          <div className="pt-4 mt-3 border-t border-[#1A1A1A]/8 flex flex-col gap-3">
            <a
              href="tel:+8801711994608"
              className="text-sm font-medium text-[#5B5B63] flex items-center gap-2 px-4 py-2.5"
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
    </header>
  );
}
