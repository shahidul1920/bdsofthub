"use client";

import React from "react";
import Image from "next/image";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUp,
  Github,
  Linkedin,
  Twitter,
  Facebook,
  Code2,
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact" className="bg-[#121214] text-white pt-12 sm:pt-16 pb-10 sm:pb-12 border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 pb-10 sm:pb-14 border-b border-white/10">
          {/* Brand & Blurb & Contact Info */}
          <div className="lg:col-span-4 space-y-6">
            <a href="#" className="inline-block bg-white p-2.5 rounded-2xl">
              <Image
                src="/bdsofthub.png"
                alt="Bdsofthub Logo"
                width={180}
                height={42}
                className="h-8 w-auto object-contain"
              />
            </a>

            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              {siteConfig.description}
            </p>

            {/* Official Contact Info */}
            <div className="space-y-2.5 text-xs text-white/80 pt-2">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F7941D] shrink-0 mt-0.5" />
                <span>{siteConfig.contact.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#E31E24] shrink-0" />
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                  className="hover:text-[#F7941D] transition-colors"
                >
                  {siteConfig.contact.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#F7941D] shrink-0" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-[#F7941D] transition-colors"
                >
                  {siteConfig.contact.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#E31E24] shrink-0" />
                <span>{siteConfig.contact.hours}</span>
              </div>
            </div>
          </div>

          {/* Links Column 1: Products */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Products
            </h4>
            <ul className="space-y-2.5 text-xs">
              {siteConfig.footerLinks.products.map((item, idx) => (
                <li key={idx}>
                  <a
                    href={item.href}
                    className="text-white/70 hover:text-[#F7941D] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Links Column 2: Industries */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Industries
            </h4>
            <ul className="space-y-2.5 text-xs">
              {siteConfig.footerLinks.industries.map((item, idx) => (
                <li key={idx}>
                  <a
                    href={item.href}
                    className="text-white/70 hover:text-[#F7941D] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Links Column 3: Company */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Company
            </h4>
            <ul className="space-y-2.5 text-xs">
              {siteConfig.footerLinks.company.map((item, idx) => (
                <li key={idx}>
                  <a
                    href={item.href}
                    className="text-white/70 hover:text-[#F7941D] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Links Column 4: Legal & Code Badge */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Legal
            </h4>
            <ul className="space-y-2.5 text-xs mb-6">
              {siteConfig.footerLinks.legal.map((item, idx) => (
                <li key={idx}>
                  <a
                    href={item.href}
                    className="text-white/70 hover:text-[#F7941D] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-[11px] font-mono text-white/60">
              <div className="flex items-center gap-1.5 text-[#F7941D] mb-1 font-bold">
                <Code2 className="w-3.5 h-3.5" />
                <span>DEV FARM CORE</span>
              </div>
              <div>Engineered for real operational scale.</div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <div>
            © 2026 <span className="text-white font-semibold">Bdsofthub</span>. All rights reserved. Software Development Farm.
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={scrollToTop}
              type="button"
              className="flex items-center gap-1.5 text-white/70 hover:text-white transition-colors cursor-pointer bg-white/5 px-3 py-1.5 rounded-full border border-white/10 hover:border-[#F7941D]/40"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5 text-[#F7941D]" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
