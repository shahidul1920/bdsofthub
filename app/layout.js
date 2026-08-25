import { Poppins, Inter } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  title: "Bdsofthub | Software Development Farm",
  description:
    "Bdsofthub is a software development farm building specialized digital systems: China sourcing automation, shipping logistics, real estate ERPs, investment management platforms, and custom e-commerce applications engineered to run your business.",
  keywords: [
    "Bdsofthub",
    "Software Development Farm",
    "1688 API Sourcing",
    "Shipping Management Software",
    "Ship For Me Logistics",
    "Real Estate Property Management",
    "Investment Management System",
    "Custom E-Commerce Development",
    "Dhaka Software Company",
    "Full-Stack Development",
  ],
  authors: [{ name: "Bdsofthub" }],
  creator: "Bdsofthub",
  publisher: "Bdsofthub",
  metadataBase: new URL("https://bdsofthub.com"),
  openGraph: {
    title: "Bdsofthub | Software Development Farm",
    description:
      "Specialized digital systems for growing businesses, including China sourcing automation, shipping logistics, real estate ERPs, and investment management platforms.",
    url: "https://bdsofthub.com",
    siteName: "Bdsofthub",
    images: [
      {
        url: "/bdsofthub.png",
        width: 1200,
        height: 630,
        alt: "Bdsofthub: Software Development Farm",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bdsofthub | Software Development Farm",
    description:
      "Specialized digital platforms built to automate operations and scale digital revenue.",
    images: ["/bdsofthub.png"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/bdsofthub.png",
  },
  alternates: {
    canonical: "https://bdsofthub.com",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Bdsofthub",
    alternateName: "Bdsofthub Software Development Farm",
    url: "https://bdsofthub.com",
    logo: "https://bdsofthub.com/bdsofthub.png",
    description:
      "Bdsofthub is a software development farm building specialized digital systems, including China sourcing automation, shipping logistics, real estate ERPs, investment management platforms, and custom e-commerce applications.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "House 20, Road 12, Sector 03",
      addressLocality: "Uttara, Dhaka",
      addressCountry: "BD",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+880 1711 994608",
      contactType: "Customer Support",
      availableLanguage: ["English", "Bengali"],
    },
  };

  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} scroll-smooth antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[#FFFFFF] text-[#1A1A1A] font-body selection:bg-[#F7941D]/20 selection:text-[#E31E24]">
        {children}
      </body>
    </html>
  );
}
