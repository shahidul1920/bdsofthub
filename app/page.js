"use client";

import React, { useState, useEffect, useRef } from "react";
import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import ProductsSection from "@/components/sections/ProductsSection";
import FeaturedSpotlight from "@/components/sections/FeaturedSpotlight";
import IndustriesSection from "@/components/sections/IndustriesSection";
import WhyChooseUsSection from "@/components/sections/WhyChooseUsSection";
import ProcessSection from "@/components/sections/ProcessSection";
import TechStackSection from "@/components/sections/TechStackSection";
import FaqSection from "@/components/sections/FaqSection";
import CtaSection from "@/components/sections/CtaSection";
import Footer from "@/components/layout/Footer";
import DemoRequestModal from "@/components/modals/DemoRequestModal";
import ProductDetailModal from "@/components/modals/ProductDetailModal";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Home() {
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [selectedDemoProduct, setSelectedDemoProduct] = useState("");
  const [activeProductDetail, setActiveProductDetail] = useState(null);
  const mainRef = useRef(null);

  const handleOpenDemo = (productId = "") => {
    setSelectedDemoProduct(productId);
    setDemoModalOpen(true);
  };

  const handleOpenProductDetail = (product) => {
    setActiveProductDetail(product);
  };

  useEffect(() => {
    if (typeof window === "undefined" || !mainRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context((self) => {
      // ── Hero entrance animation (runs once on page load) ──
      const badge = self.selector("[data-hero-badge]");
      const words = self.selector("[data-hero-heading] .hero-word");
      const sub = self.selector("[data-hero-sub]");
      const ctas = self.selector("[data-hero-cta]");
      const visual = self.selector("[data-hero-visual]");
      const stats = self.selector("[data-hero-stat]");
      const trust = self.selector("[data-hero-trust]");

      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });

      if (badge.length) {
        heroTl.from(badge, {
          opacity: 0,
          y: 20,
          scale: 0.95,
          duration: 0.5,
          delay: 0.15,
        });
      }
      if (words.length) {
        heroTl.from(
          words,
          {
            opacity: 0,
            y: 40,
            rotateX: 15,
            duration: 0.6,
            stagger: 0.08,
          },
          "-=0.2"
        );
      }
      if (sub.length) {
        heroTl.from(
          sub,
          {
            opacity: 0,
            y: 20,
            duration: 0.5,
          },
          "-=0.3"
        );
      }
      if (ctas.length) {
        heroTl.from(
          ctas,
          {
            opacity: 0,
            y: 20,
            duration: 0.4,
            stagger: 0.1,
          },
          "-=0.25"
        );
      }
      if (visual.length) {
        heroTl.from(
          visual,
          {
            opacity: 0,
            y: 40,
            scale: 0.97,
            duration: 0.7,
          },
          "-=0.3"
        );
      }
      if (stats.length) {
        heroTl.from(
          stats,
          {
            opacity: 0,
            y: 25,
            duration: 0.4,
            stagger: 0.08,
          },
          "-=0.4"
        );
      }
      if (trust.length) {
        heroTl.from(
          trust,
          {
            opacity: 0,
            y: 15,
            duration: 0.4,
          },
          "-=0.2"
        );
      }

      // ── Section headers: slide up + fade ──
      gsap.utils.toArray("[data-section-header]").forEach((el) => {
        gsap.from(el, {
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            toggleActions: "play none none none",
          },
          opacity: 0,
          y: 35,
          duration: 0.6,
          ease: "power2.out",
        });
      });

      // ── Cards: smooth reveal with full transform clearance ──
      gsap.utils.toArray("[data-animate-cards]").forEach((container) => {
        gsap.fromTo(
          container,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
            clearProps: "all",
            scrollTrigger: {
              trigger: container,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      // ── Generic reveal elements ──
      gsap.utils.toArray("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            toggleActions: "play none none none",
          },
          opacity: 0,
          y: 25,
          duration: 0.55,
          ease: "power2.out",
        });
      });

      // ── Slide from left ──
      gsap.utils.toArray("[data-reveal-left]").forEach((el) => {
        gsap.from(el, {
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            toggleActions: "play none none none",
          },
          opacity: 0,
          x: -30,
          duration: 0.55,
          ease: "power2.out",
        });
      });

      // ── Slide from right ──
      gsap.utils.toArray("[data-reveal-right]").forEach((el) => {
        gsap.from(el, {
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            toggleActions: "play none none none",
          },
          opacity: 0,
          x: 30,
          duration: 0.55,
          ease: "power2.out",
        });
      });

      // ── Scale-in for CTA banners ──
      gsap.utils.toArray("[data-reveal-scale]").forEach((el) => {
        gsap.from(el, {
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none none",
          },
          opacity: 0,
          scale: 0.95,
          y: 20,
          duration: 0.6,
          ease: "power2.out",
        });
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={mainRef} className="min-h-screen flex flex-col bg-white text-[#1A1A1A]">
      <Navbar onOpenDemo={handleOpenDemo} />

      <main className="flex-1 w-full">
        <HeroSection onOpenDemo={handleOpenDemo} />
        <ProductsSection
          onSelectProduct={handleOpenProductDetail}
          onOpenDemo={handleOpenDemo}
        />
        <FeaturedSpotlight onOpenDemo={handleOpenDemo} />
        <IndustriesSection onOpenDemo={handleOpenDemo} />
        <WhyChooseUsSection />
        <ProcessSection onOpenDemo={handleOpenDemo} />
        <TechStackSection />
        <FaqSection />
        <CtaSection onOpenDemo={handleOpenDemo} />
      </main>

      <Footer />

      <DemoRequestModal
        isOpen={demoModalOpen}
        onClose={() => setDemoModalOpen(false)}
        defaultProduct={selectedDemoProduct}
      />

      <ProductDetailModal
        product={activeProductDetail}
        isOpen={!!activeProductDetail}
        onClose={() => setActiveProductDetail(null)}
        onOpenDemo={handleOpenDemo}
      />
    </div>
  );
}
