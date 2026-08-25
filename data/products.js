export const productsData = [
  {
    id: "1688-sourcing",
    title: "1688 API Sourcing Portal",
    category: "China Sourcing Solution",
    badge: "Automation Core",
    icon: "Globe2",
    shortDescription:
      "Automate wholesale sourcing from China via 1688 with live price and stock sync, dual-warehouse barcode tracking, and reseller CRM.",
    overview:
      "A complete end-to-end China to Bangladesh automated sourcing engine. It directly interfaces with the 1688 open API to extract live product listings, auto-translate specifications, calculate multi-tier RMB exchange rates and landed freight costs, and sync inventory across international clearing warehouses.",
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
    title: "Shipping & Freight Logistics Suite",
    category: "Logistics Solution",
    badge: "Logistics Ready",
    icon: "Truck",
    shortDescription:
      "Complete freight forwarding platform for order sourcing requests, package bookings, dual-warehouse intake, and customs manifests.",
    overview:
      "Engineered specifically for international freight forwarders, cargo agents, and Ship For Me logistics providers. Streamlines order requests, parcel booking, dimensional weight (CBM) measurement, automated shipping mark assignment, warehouse QC, and customer shipment telemetry.",
    features: [
      "Order sourcing request & quotation workflow",
      "Customer package booking & shipping mark tracking",
      "China & BD warehouse scanning and CBM measurement",
      "Self-service client tracking portal with SMS alerts",
    ],
    technicalHighlights: [
      "Automated customs manifest generation (PDF / Excel)",
      "Live tracking telemetry with SMS & WhatsApp alert hooks",
      "Volumetric weight (CBM) vs gross weight tariff engine",
      "Multi-branch container weight & invoice reconciliation",
    ],
    specs: {
      deliveryTime: "6 - 8 Weeks",
      architecture: "Next.js SSR + Express API + Redis Cache",
      integrations: ["Air & Sea Carrier Feeds", "Customs Clearing APIs", "Bulk SMS Gateway", "SSLCommerz"],
      scale: "50,000+ monthly shipments",
    },
  },
  {
    id: "real-estate-platform",
    title: "Real Estate & Property Management",
    category: "Real Estate Solution",
    badge: "Asset Intelligence",
    icon: "Building2",
    shortDescription:
      "Modern real estate ERP and property portal for project listings, unit inventory, floor plans, and automated sales booking pipelines.",
    overview:
      "An enterprise property management ecosystem designed for real estate developers and property agencies. Features high-converting project showcases, detailed unit status tracking (Available / Booked / Sold), floor plan management, agent/buyer CRM, and automated sales reporting.",
    features: [
      "Project & property showcase with search & filters",
      "Unit-level inventory management (Size, Floor, Status)",
      "Automated booking reference & sales pipeline",
      "Role-based access (Admin, Agent, Buyer CRM)",
    ],
    technicalHighlights: [
      "Interactive floor plan viewer & instant unit status update",
      "Automated booking reference generation & sales contract tracking",
      "Multi-language (English + Bengali) & multi-currency support",
      "Admin analytics dashboard with PDF/Excel/CSV export",
    ],
    specs: {
      deliveryTime: "6 - 9 Weeks",
      architecture: "Next.js 15+ App Router + Node.js + MongoDB",
      integrations: ["Payment Gateways", "Cloudinary Image CDN", "Google Maps API", "SMS Gateway"],
      scale: "10,000+ property units with sub-second search",
    },
  },
  {
    id: "investment-management",
    title: "Investment Management System",
    category: "FinTech Solution",
    badge: "FinTech Core",
    icon: "Landmark",
    shortDescription:
      "Automated investment platform for profit-sharing and fixed-return models with automated EMI schedules, payment reminders, and ledgers.",
    overview:
      "A specialized investment management application with integrated investor dashboards and back-office ledger controls. Supports Equity-Based (Profit Sharing) and Debt-Based (Fixed % Return) models, automated EMI calculation, payment gateway collections, automated SMS/email reminders, and scheduled investor consultations.",
    features: [
      "Equity profit-sharing & fixed-term return management",
      "Automatic EMI schedule generation & ledger tracking",
      "Multi-channel payment reminders (SMS, Email, Push)",
      "Investor dashboard with ROI graphs & meeting scheduler",
    ],
    technicalHighlights: [
      "Automated investor ledger updates upon payment confirmation",
      "Multi-gateway checkout: bKash, Nagad, Rocket & bank slip uploads",
      "Online (Zoom/Meet) & offline meeting booking module",
      "Daily collection analytics, overdue alerts, and ROI calculators",
    ],
    specs: {
      deliveryTime: "7 - 10 Weeks",
      architecture: "Next.js SSR + Express Financial Ledger Engine + Redis",
      integrations: ["bKash Tokenized", "Nagad", "Rocket", "Bank APIs", "Calendar / Meeting APIs"],
      scale: "Enterprise financial transactions with bank-grade audit logs",
    },
  },
  {
    id: "general-ecommerce",
    title: "General E-Commerce System",
    category: "E-Commerce Solution",
    badge: "High Conversion",
    icon: "ShoppingBag",
    shortDescription:
      "Single-vendor e-commerce platform built on Node.js and Next.js, engineered for rapid checkout conversions and automated courier delivery.",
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
      "Bespoke web applications and e-commerce platforms engineered around your brand identity, custom workflows, and enterprise scale.",
    overview:
      "Tailor-made for luxury, enterprise, and high-volume brands. Every UI element, micro-interaction, database schema, and back-office integration is architected exclusively around your brand identity and complex operational requirements.",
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
];
