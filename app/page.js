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
    if (typeof window !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        // Animate sections gently on scroll
        const sections = document.querySelectorAll("section");
        sections.forEach((section) => {
          gsap.fromTo(
            section,
            { opacity: 0.88, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              ease: "power2.out",
              scrollTrigger: {
                trigger: section,
                start: "top 85%",
                toggleActions: "play none none none",
              },
            }
          );
        });
      }, mainRef);

      return () => ctx.revert();
    }
  }, []);

  return (
    <div ref={mainRef} className="min-h-screen flex flex-col bg-white text-[#1A1A1A]">
      {/* Top Fixed Sticky Navbar */}
      <Navbar onOpenDemo={handleOpenDemo} />

      {/* Main Single-Page Content */}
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

      {/* Bottom Footer */}
      <Footer />

      {/* Interactive Modals */}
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
