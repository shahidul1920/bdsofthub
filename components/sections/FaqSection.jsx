"use client";

import React from "react";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import Accordion from "@/components/ui/Accordion";
import { faqData } from "@/data/faq";
import { MessageSquareQuestion } from "lucide-react";

export default function FaqSection() {
  return (
    <section id="faq" className="py-20 lg:py-28 bg-[#F7F7F8] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Badge variant="brand" className="mb-3">
            {faqData.eyebrow}
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1A1A1A] tracking-tight leading-tight mb-4">
            {faqData.heading}
          </h2>
          <p className="text-base sm:text-lg text-[#5B5B63] leading-relaxed">
            {faqData.subheading}
          </p>
        </div>

        {/* FAQ Accordion in Container */}
        <Card className="p-6 sm:p-10 bg-white border border-[#1A1A1A]/10 shadow-lg rounded-3xl" hover={false}>
          <Accordion items={faqData.items} />
        </Card>
      </div>
    </section>
  );
}
