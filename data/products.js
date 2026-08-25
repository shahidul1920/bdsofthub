export const productsData = [
  {
    id: "1688-sourcing",
    title: "1688 API Sourcing Portal",
    category: "China Sourcing Solution",
    badge: "Automation Core",
    icon: "Globe2",
    shortDescription:
      "Automate wholesale sourcing directly from China via 1688.com — with real-time price and stock sync, dual China/BD warehouse barcode tracking, and a full reseller CRM.",
    overview:
      "A complete end-to-end China-to-Bangladesh automated sourcing engine. It directly interfaces with the 1688 open API to extract live product listings, auto-translate specifications, calculate multi-tier RMB exchange rates and landed freight costs, and sync inventory across international clearing warehouses.",
    features: [
      "Real-time 1688 price & stock sync",
      "China & Bangladesh warehouse barcode scanning",
      "In-warehouse QC & logistics coordination",
      "Reseller panel with OTP verification",
    ],
    technicalHighlights: [
      "Sub-second 1688 API product parser & translation pipeline",
      "Dynamic RMB to BDT currency conversion with custom margin rules",
      "Automated China & BD dual-warehouse barcode tracking",
      "Role-based CRM with multi-tier agent commissions and OTP auth",
    ],
    specs: {
      deliveryTime: "6 - 8 Weeks",
      architecture: "Decoupled Next.js + Node.js Microservices",
      integrations: ["1688 Open API", "Taobao CDN", "bKash / Nagad", "Thermal Barcode API"],
      scale: "100k+ SKU sync capacity",
    },
  },
  {
    id: "shipping-management",
    title: "Shipping Management System",
    category: "Logistics Solution",
    badge: "Logistics Ready",
    icon: "Truck",
    shortDescription:
      "A complete freight and shipping management platform for international importing — covering everything from sourcing and booking to customs-ready manifests.",
    overview:
      "Engineered specifically for international freight forwarders and cargo agents. Streamlines air and sea shipping workflows, generates customs-compliant manifests, manages multi-country container storage logs, and provides clients with live shipment telemetry.",
    features: [
      "Full sourcing & booking workflows",
      "China & BD warehouse logistics coordination",
      "Self-service client shipment portal",
      "Dynamic weight & tariff calculator",
    ],
    technicalHighlights: [
      "Automated customs manifest generation (PDF / Excel)",
      "Live tracking telemetry with SMS & WhatsApp alert hooks",
      "Volumetric weight (CBM) vs gross weight tariff engine",
      "Multi-branch container invoice reconciliation",
    ],
    specs: {
      deliveryTime: "6 - 8 Weeks",
      architecture: "Next.js SSR + Express API + Redis Cache",
      integrations: ["Air & Sea Carrier Feeds", "Customs Clearing APIs", "Bulk SMS Gateway", "SSLCommerz"],
      scale: "50,000+ monthly shipments",
    },
  },
  {
    id: "general-ecommerce",
    title: "General E-Commerce System",
    category: "E-Commerce Solution",
    badge: "High Conversion",
    icon: "ShoppingBag",
    shortDescription:
      "A single-vendor e-commerce platform built on Node.js, Next.js, and MongoDB — made for fast-moving retail brands that need conversion, not just a storefront.",
    overview:
      "Designed for high-growth direct-to-consumer and retail brands. Engineered for lightning-fast checkouts, multi-channel marketing campaigns, automated courier parcel dispatch, and aggressive conversion rate optimization.",
    features: [
      "Unlimited conversion-optimized landing pages",
      "Abandoned cart recovery engine",
      "Pathao & Steadfast courier API integration",
      "Fraud guard & bulk SMS engine",
    ],
    technicalHighlights: [
      "Zero-friction 1-page checkout with instant OTP verification",
      "Automated Steadfast, Pathao & Paperfly courier consignment creation",
      "Automated phone duplicate / fraud order detection",
      "Instant landing page builder with custom sales funnel tracking",
    ],
    specs: {
      deliveryTime: "3 - 5 Weeks",
      architecture: "Next.js 15+ App Router + MongoDB Atlas",
      integrations: ["Pathao Courier", "Steadfast Courier", "bKash Tokenized", "Nagad", "Facebook CAPI"],
      scale: "10,000+ daily orders with sub-second page loads",
    },
  },
  {
    id: "custom-branded-ecommerce",
    title: "Custom Branded E-Commerce",
    category: "Custom Solution",
    badge: "Bespoke Scale",
    icon: "Sparkles",
    shortDescription:
      "Fully custom e-commerce web applications for established businesses that have outgrown templates and need a platform built entirely around their brand and operations.",
    overview:
      "Tailor-made for luxury, enterprise, and high-volume fashion/lifestyle brands. Every UI element, micro-interaction, database schema, and back-office integration is architected exclusively around your brand identity and complex operational requirements.",
    features: [
      "Bespoke full-stack build (React, Next.js, Node.js, Express, MongoDB)",
      "Custom motion design & UI engineering",
      "Enterprise-level scalability",
      "Third-party logistics & payment gateway integrations",
    ],
    technicalHighlights: [
      "Handcrafted GSAP motion design & luxury interactive product views",
      "Decoupled headless architecture for maximum resilience and speed",
      "Custom warehouse inventory sync across physical retail outlets",
      "Enterprise audit logging and granular staff access control",
    ],
    specs: {
      deliveryTime: "10 - 14 Weeks",
      architecture: "Headless Next.js + Microservice Node/Express + Redis",
      integrations: ["ERP Systems", "Multi-currency Stripe / SSLCommerz", "Automated Logistics", "BI Dashboards"],
      scale: "Infinite cloud scalability with global edge caching",
    },
  },
  {
    id: "restaurant-chain",
    title: "Restaurant Chain Management",
    category: "Restaurant Solution",
    badge: "Zero Latency",
    icon: "UtensilsCrossed",
    shortDescription:
      "An all-in-one operating system for multi-branch restaurants — unifying front-of-house ordering with back-office inventory, finance, and HR.",
    overview:
      "A comprehensive multi-outlet hospitality operating system. Connects QR table ordering, waiter handheld terminals, and direct thermal kitchen printer dispatch with central recipe-based inventory management, payroll, and branch telemetry.",
    features: [
      "Centralized multi-branch dashboard",
      "Omnichannel POS billing (dine-in, takeaway, delivery)",
      "End-to-end kitchen inventory & recipe-based stock control",
      "Integrated finance & HRM suite",
    ],
    technicalHighlights: [
      "Local ESC/POS network thermal printer bridge (sub-second KOT print)",
      "Recipe-level ingredient inventory auto-deduction upon order punch",
      "Real-time central branch revenue & cashier audit telemetry",
      "QR table contactless ordering with digital payment split",
    ],
    specs: {
      deliveryTime: "8 - 12 Weeks",
      architecture: "Next.js Web Client + Node.js Realtime Socket Server + ESC/POS Gateway",
      integrations: ["ESC/POS Network Printers", "Card Terminals", "bKash QR", "Delivery Aggregators"],
      scale: "50+ physical branches per central cloud instance",
    },
  },
];
