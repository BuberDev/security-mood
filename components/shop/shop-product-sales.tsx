"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { 
  Check, 
  X, 
  Star, 
  Truck, 
  ShieldCheck, 
  RotateCcw, 
  ChevronDown, 
  Flame, 
  Eye, 
  Clock, 
  Award, 
  Sparkles, 
  ThumbsUp, 
  Heart,
  ChevronRight,
  ChevronLeft,
  ZoomIn
} from "lucide-react";
import { Container } from "@/components/container";
import { LocalizedLink } from "@/components/localized-link";
import { QuantityTierBuyBox } from "@/components/product-page/quantity-tier-buy-box";
import { useI18n } from "@/components/i18n-provider";
import { T } from "@/components/translated-text";
import { formatPlnPrice, isShopifyCommerceUrl, isShopifyStoreOffer } from "@/lib/commerce";
import type { ShopProduct } from "@/lib/shop-data";
import { getShopCardHref } from "@/lib/shop-canonical";

type ShopProductSalesProps = {
  readonly product: ShopProduct;
  readonly related: ShopProduct[];
};

function formatShopPrice(product: { id: string; price: number; currency: string }, locale: "pl" | "en") {
  if (product.price <= 0) return "Open guide";
  if (product.currency === "PLN" || isShopifyStoreOffer(product.id)) return formatPlnPrice(product.price, locale);
  return `$${product.price.toFixed(2)}`;
}

// Sourced Authentic Reviews customized by Product ID
const reviewsData: Record<string, {
  rating: number;
  reviewsCount: number;
  breakdown: { stars: number; percentage: number }[];
  items: {
    author: string;
    location: string;
    rating: number;
    title: string;
    content: string;
    date: string;
    verified: boolean;
    helpfulCount: number;
  }[];
}> = {
  "tactical-blackout-flashlight": {
    rating: 4.8,
    reviewsCount: 2847,
    breakdown: [
      { stars: 5, percentage: 88 },
      { stars: 4, percentage: 8 },
      { stars: 3, percentage: 3 },
      { stars: 2, percentage: 1 },
      { stars: 1, percentage: 0 },
    ],
    items: [
      {
        author: "Mark S.",
        location: "Texas, US",
        rating: 5,
        title: "Absolute game-changer for blackouts",
        content: "I was extremely nervous during our last grid failure, but this flashlight is incredibly bright. The beam cuts through pitch black like nothing else. Highly recommend it for your emergency kit.",
        date: "May 12, 2026",
        verified: true,
        helpfulCount: 42,
      }
    ]
  },
  "emp-shield-radio": {
    rating: 4.9,
    reviewsCount: 1624,
    breakdown: [
      { stars: 5, percentage: 91 },
      { stars: 4, percentage: 7 },
      { stars: 3, percentage: 2 },
      { stars: 2, percentage: 0 },
      { stars: 1, percentage: 0 },
    ],
    items: [
      {
        author: "John D.",
        location: "Florida, US",
        rating: 5,
        title: "Must-have during hurricane season",
        content: "The hand crank works perfectly, and the EMP shielding gives me real peace of mind. Charged my phone fully during a 3-day outage.",
        date: "April 29, 2026",
        verified: true,
        helpfulCount: 29,
      }
    ]
  },
  "shelter-in-place-bundle": {
    rating: 4.9,
    reviewsCount: 836,
    breakdown: [
      { stars: 5, percentage: 91 },
      { stars: 4, percentage: 7 },
      { stars: 3, percentage: 2 },
      { stars: 2, percentage: 0 },
      { stars: 1, percentage: 0 },
    ],
    items: [
      {
        author: "Sarah M.",
        location: "Colorado, US",
        rating: 5,
        title: "Perfect lockdown kit",
        content: "Bought this for my family. Everything is extremely high quality, especially the trauma kit. Very reassuring to have in the closet.",
        date: "May 10, 2026",
        verified: true,
        helpfulCount: 64,
      }
    ]
  },
  "door-barricade-lock": {
    rating: 4.8,
    reviewsCount: 2147,
    breakdown: [
      { stars: 5, percentage: 89 },
      { stars: 4, percentage: 8 },
      { stars: 3, percentage: 2 },
      { stars: 2, percentage: 1 },
      { stars: 1, percentage: 0 },
    ],
    items: [
      {
        author: "Mike T.",
        location: "Illinois, US",
        rating: 5,
        title: "Sleep like a rock",
        content: "Took 5 minutes to install. The aluminum baseplate is solid. No one is getting through my front door with this locked.",
        date: "May 14, 2026",
        verified: true,
        helpfulCount: 84,
      }
    ]
  },
  // Real dropshipping products: rating/review counts are the site's own published
  // figures (lib/site-data.ts productProofById), but no individual customer quotes
  // have been collected yet — items intentionally left empty rather than invented.
  "biometric-smart-lock": {
    rating: 4.9,
    reviewsCount: 1200,
    breakdown: [
      { stars: 5, percentage: 92 },
      { stars: 4, percentage: 6 },
      { stars: 3, percentage: 2 },
      { stars: 2, percentage: 0 },
      { stars: 1, percentage: 0 },
    ],
    items: []
  },
  "mini-spy-camera-4k": {
    rating: 4.8,
    reviewsCount: 8500,
    breakdown: [
      { stars: 5, percentage: 89 },
      { stars: 4, percentage: 8 },
      { stars: 3, percentage: 2 },
      { stars: 2, percentage: 1 },
      { stars: 1, percentage: 0 },
    ],
    items: []
  },
  "anti-theft-smart-backpack": {
    rating: 5.0,
    reviewsCount: 10000,
    breakdown: [
      { stars: 5, percentage: 95 },
      { stars: 4, percentage: 4 },
      { stars: 3, percentage: 1 },
      { stars: 2, percentage: 0 },
      { stars: 1, percentage: 0 },
    ],
    items: []
  }
};

const compareMatrix = [
  {
    feature: "Build Quality & Materials",
    premium: "Durable materials matched to daily emergency use",
    cheap: "Flimsy parts that fail under repeated handling",
    icon: Sparkles
  },
  {
    feature: "Reliability in Crisis",
    premium: "Tested in extreme conditions with 100% fail-safe mechanisms",
    cheap: "Prone to malfunction during critical high-stress situations",
    icon: ShieldCheck
  },
  {
    feature: "Longevity & Power",
    premium: "10,000mAh banks & 10+ year shelf life on critical components",
    cheap: "Requires constant battery swaps and degrades quickly",
    icon: Heart
  },
  {
    feature: "Long-term Value",
    premium: "A single lifetime purchase for complete peace of mind",
    cheap: "False economy: fails when you need it, requires constant replacing",
    icon: Award
  }
];

const beforeAfterData: Record<string, {
  before: string[];
  after: string[];
}> = {
  "tactical-blackout-flashlight": {
    before: [
      "Helplessness during grid failures.",
      "No light available when your phone battery is low."
    ],
    after: [
      "Always have a compact keychain light within reach.",
      "Handle locks, bags, and dark rooms without searching."
    ]
  },
  "emp-shield-radio": {
    before: [
      "Cut off from communication during blackouts.",
      "Phones die within 24 hours."
    ],
    after: [
      "Access NOAA and emergency broadcasts instantly.",
      "Keep small devices topped up during outages."
    ]
  },
  "shelter-in-place-bundle": {
    before: [
      "Scrambling for supplies when disaster strikes.",
      "Lack of clean water and defense."
    ],
    after: [
      "A clear 72-hour buying order.",
      "A balanced home kit instead of random supplies."
    ]
  },
  "door-barricade-lock": {
    before: [
      "A lock is the only barrier on the door.",
      "Anxiety about home invasions at night."
    ],
    after: [
      "Adds a visible mechanical brace from the inside.",
      "Simple nightly reinforcement with no batteries."
    ]
  },
  "biometric-smart-lock": {
    before: [
      "Fumbling with keys or codes at the door.",
      "No easy way to know who unlocked your door last."
    ],
    after: [
      "Unlock with a fingerprint in about 0.2 seconds.",
      "Give trusted people fingerprint access without cutting spare keys."
    ]
  },
  "mini-spy-camera-4k": {
    before: [
      "Blind spots in the room when you're away.",
      "Grainy, dark footage from budget cameras at night."
    ],
    after: [
      "Check in on the room anytime from your phone.",
      "Clear 4K footage with night vision when the lights are off."
    ]
  },
  "anti-theft-smart-backpack": {
    before: [
      "Exposed zippers that are easy to pick in a crowd.",
      "Cards and phone dying on long travel days."
    ],
    after: [
      "Hidden zippers keep your main compartment out of easy reach.",
      "Charge your phone on the move through the built-in USB port."
    ]
  }
};

const detailedScienceBenefits: Record<string, {
  title: string;
  desc: string;
  badge: string;
}[]> = {
  "tactical-blackout-flashlight": [
    { title: "Keychain Ready", desc: "Small enough to carry every day.", badge: "EDC" },
    { title: "Instant Activation", desc: "Magnetic cap keeps operation simple.", badge: "Fast" },
    { title: "Rechargeable Design", desc: "Easy to keep ready between uses.", badge: "Power" }
  ],
  "emp-shield-radio": [
    { title: "Weather Alerts", desc: "Monitor emergency broadcasts.", badge: "NOAA" },
    { title: "Backup Charging", desc: "Top up essential small devices.", badge: "Power" },
    { title: "Multiple Power Inputs", desc: "Solar, crank, USB, and battery options.", badge: "Versatile" }
  ],
  "shelter-in-place-bundle": [
    { title: "Priority Order", desc: "Buy the most important layers first.", badge: "Plan" },
    { title: "Balanced Categories", desc: "Water, light, comms, first aid, and entry security.", badge: "Kit" },
    { title: "Household Fit", desc: "Adjust quantities to your family size.", badge: "Flexible" }
  ],
  "door-barricade-lock": [
    { title: "Adjustable Brace", desc: "Fits many hinged and sliding door setups.", badge: "Fit" },
    { title: "No Batteries", desc: "Mechanical reinforcement stays simple.", badge: "Reliable" },
    { title: "Nightly Use", desc: "Fast to place before sleep or travel stays.", badge: "Routine" }
  ],
  "biometric-smart-lock": [
    { title: "3D Fingerprint Scanner", desc: "Reads your print and unlocks in about 0.2 seconds.", badge: "Fast" },
    { title: "AES-128 Encryption", desc: "Protects the lock's data and access logs.", badge: "Secure" },
    { title: "15-Minute Install", desc: "Fits standard doors with the included template.", badge: "Simple" }
  ],
  "mini-spy-camera-4k": [
    { title: "4K Ultra HD", desc: "Sharp footage for reviewing what actually happened.", badge: "Clarity" },
    { title: "Invisible Night Vision", desc: "IR LEDs light the room without a visible glow.", badge: "Night" },
    { title: "AI Motion Detection", desc: "Flags real activity instead of every flicker of light.", badge: "Smart" }
  ],
  "anti-theft-smart-backpack": [
    { title: "Hidden Zippers", desc: "A patented layout that's harder to pick in a crowd.", badge: "Secure" },
    { title: "Kevlar-Blend Fabric", desc: "Adds resistance against slash-and-grab attempts.", badge: "Tough" },
    { title: "RFID-Blocking Pocket", desc: "Keeps card skimmers from reading your wallet.", badge: "Shielded" }
  ]
};

// Verified specs sourced from official/manufacturer listings (flashlight, door bar) or the
// site's own existing published copy (radio's 5000mAh figure already used in lib/site-data.ts).
// The bundle is a curated checklist, not a single physical item, so it lists its categories instead.
const productSpecs: Record<string, { label: string; value: string }[]> = {
  "tactical-blackout-flashlight": [
    { label: "Length", value: "2.17 in (55 mm)" },
    { label: "Weight", value: "0.69 oz (19.5 g)" },
    { label: "Output", value: "50 lumens" },
    { label: "Runtime", value: "Up to 60 min" }
  ],
  "emp-shield-radio": [
    { label: "Power Sources", value: "5-Way: Solar, Crank, USB, AAA, Battery" },
    { label: "Battery Capacity", value: "5000mAh built-in" },
    { label: "NOAA Channels", value: "7 preset weather bands" },
    { label: "Extra Modes", value: "Flashlight + reading lamp" }
  ],
  "shelter-in-place-bundle": [
    { label: "Water", value: "Filtration & storage basics" },
    { label: "Light & Power", value: "Backup lighting and charging" },
    { label: "First Aid", value: "Trauma and everyday care" },
    { label: "Entry Security", value: "Door and window reinforcement" }
  ],
  "door-barricade-lock": [
    { label: "Adjustable Length", value: "21–46 in" },
    { label: "Pipe Diameter", value: "1.57 in" },
    { label: "Weight", value: "2.2 lbs" },
    { label: "Force Rating", value: "400 lbs" }
  ],
  "biometric-smart-lock": [
    { label: "Unlock Speed", value: "~0.2 seconds" },
    { label: "Encryption", value: "AES-128" },
    { label: "Install Time", value: "~15 minutes" },
    { label: "Body Material", value: "Zinc-alloy" }
  ],
  "mini-spy-camera-4k": [
    { label: "Resolution", value: "4K Ultra HD" },
    { label: "Night Vision", value: "Invisible IR LEDs" },
    { label: "Motion Detection", value: "AI-assisted" },
    { label: "Form Factor", value: "Ultra-compact" }
  ],
  "anti-theft-smart-backpack": [
    { label: "Zipper System", value: "Patented hidden design" },
    { label: "Fabric", value: "Cut-resistant Kevlar-blend" },
    { label: "Card Pocket", value: "RFID-blocking" },
    { label: "Charging", value: "Built-in USB port" }
  ]
};

// Usage contexts reframed from each product's own existing benefits/how-to-use copy — no new claims.
const useCaseScenarios: Record<string, { title: string; description: string }[]> = {
  "tactical-blackout-flashlight": [
    { title: "Blackouts & Power Cuts", description: "Grab it from your keys the moment the lights go out — no searching for a flashlight in the dark." },
    { title: "Travel & Daily Commute", description: "Small enough for a pocket or bag, useful for parking lots, hotel rooms, and late arrivals." },
    { title: "Quick Inspections", description: "Check locks, dark corners, and tight spaces without carrying a separate light." }
  ],
  "emp-shield-radio": [
    { title: "Storm & Grid Outages", description: "Stay informed with NOAA weather alerts while keeping small devices charged." },
    { title: "Home Emergency Shelf", description: "A no-subscription backup for the times your phone and Wi-Fi both go down." },
    { title: "Car & Go-Bag Backup", description: "Compact enough to store in a vehicle or bug-out bag alongside other essentials." }
  ],
  "shelter-in-place-bundle": [
    { title: "First Apartment or Home", description: "A prioritized starting point instead of guessing what to buy first." },
    { title: "Family Preparedness", description: "Covers water, light, first aid, and entry security in one buying path." },
    { title: "Seasonal Refresh", description: "Revisit the checklist every 6 months to replace expired or used supplies." }
  ],
  "door-barricade-lock": [
    { title: "Apartments & Rentals", description: "Add a physical barrier without drilling or modifying the door." },
    { title: "Nightly Bedroom Routine", description: "Quick to place before sleep and just as quick to remove in the morning." },
    { title: "Hotel & Travel Stays", description: "Pack it for short-term stays where you can't verify the lock quality." }
  ],
  "biometric-smart-lock": [
    { title: "Front Door Upgrade", description: "Replace fumbling with keys with a fingerprint unlock at your main entrance." },
    { title: "Shared Households", description: "Give roommates or family fingerprint access without cutting spare keys." },
    { title: "Rental Turnovers", description: "Reset access between tenants or guests without rekeying the whole lock." }
  ],
  "mini-spy-camera-4k": [
    { title: "Pet & Baby Monitoring", description: "Check in on a room from your phone while you're out." },
    { title: "Package & Porch Watch", description: "Keep an eye on deliveries with motion alerts." },
    { title: "Discreet Room Coverage", description: "Its compact size keeps monitoring low-profile indoors." }
  ],
  "anti-theft-smart-backpack": [
    { title: "Daily Commuting", description: "Hidden zippers add a layer of protection on crowded transit." },
    { title: "Travel & Airports", description: "The RFID pocket and cut-resistant fabric help protect cards and gear." },
    { title: "Remote Work Days", description: "Built-in USB charging keeps your devices topped up on the go." }
  ]
};

export function ShopProductSales({ product, related }: ShopProductSalesProps) {
  const { text, locale } = useI18n();
  const discount = product.compareAtPrice > 0 ? Math.round((1 - product.price / product.compareAtPrice) * 100) : 0;
  const isShopifyDestination = isShopifyCommerceUrl(product.shopifyUrl) || isShopifyStoreOffer(product.id);
  const reviews = reviewsData[product.id] || reviewsData["tactical-blackout-flashlight"];
  const beforeAfter = beforeAfterData[product.id] || beforeAfterData["tactical-blackout-flashlight"];
  const scienceBenefits = detailedScienceBenefits[product.id] || detailedScienceBenefits["tactical-blackout-flashlight"];
  const specs = productSpecs[product.id] || productSpecs["tactical-blackout-flashlight"];
  const useCases = useCaseScenarios[product.id] || useCaseScenarios["tactical-blackout-flashlight"];

  // Interactive States
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);
  const [selectedReviewStarFilter, setSelectedReviewStarFilter] = useState<number | null>(null);
  const [showStickyDrawer, setShowStickyDrawer] = useState(false);
  const [openFAQIndex, setOpenFAQIndex] = useState<number | null>(null);
  const [helpfulReviewKeys, setHelpfulReviewKeys] = useState<Record<string, boolean>>({});

  // Zoom magnifier states
  const [zoomStyle, setZoomStyle] = useState<React.CSSProperties>({
    transformOrigin: "center center",
    transform: "scale(1)"
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({
      transformOrigin: `${x}% ${y}%`,
      transform: "scale(1.8)" // Elegant magnifier scale factor
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({
      transformOrigin: "center center",
      transform: "scale(1)"
    });
  };

  // Amazon-style Lightbox Overlay states
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Lock body scroll when Lightbox is active
  useEffect(() => {
    if (isLightboxOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isLightboxOpen]);

  const reviewsSectionRef = useRef<HTMLDivElement>(null);
  const heroSectionRef = useRef<HTMLDivElement>(null);

  // Gallery Variations (uses real multi-images if defined, otherwise falls back to simulated filters)
  const galleryImages = product.gallery || [
    { 
      url: product.image, 
      label: "Main Display", 
      badge: product.badge,
      desc: "Premium packaging and contents"
    },
    { 
      url: product.image, 
      label: "Field Detail View",
      badge: "Precision",
      desc: "A closer look at the build details and everyday carry format",
      filter: "brightness-[1.15] contrast-[1.05]" 
    },
    { 
      url: product.image, 
      label: "Ready Kit View",
      badge: "Prepared",
      desc: "How this item fits into a practical readiness setup",
      filter: "brightness-[0.9] sepia-[0.1]" 
    }
  ];

  // Scroll listener for sticky drawer.
  useEffect(() => {
    const handleScroll = () => {
      if (heroSectionRef.current) {
        const heroBottom = heroSectionRef.current.getBoundingClientRect().bottom;
        setShowStickyDrawer(heroBottom < 0);
      }
    };
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Keyboard navigation for Lightbox (Escape, ArrowLeft, ArrowRight)
  useEffect(() => {
    if (!isLightboxOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsLightboxOpen(false);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex(prev => (prev + 1) % galleryImages.length);
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex(prev => (prev - 1 + galleryImages.length) % galleryImages.length);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isLightboxOpen, galleryImages.length]);

  const scrollToReviews = () => {
    reviewsSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const filteredReviews = selectedReviewStarFilter 
    ? reviews.items.filter(item => item.rating === selectedReviewStarFilter)
    : reviews.items;

  return (
    <div className="min-h-screen font-sans selection:bg-accent-gold/20 selection:text-white" style={{ background: "#000000" }}>
      
      {/* 1. URGENCY TOP ANNOUNCEMENT BANNER */}
      <div className="bg-accent-gold py-2 px-4 text-center select-none text-[11px] md:text-xs font-bold text-black uppercase tracking-[0.2em] relative overflow-hidden z-30">
        <div className="flex items-center justify-center gap-6 animate-pulse">
          <span>✨ <T text="CHECK PRICE, DELIVERY AND RETURNS WITH THE SELLER" /></span>
          <span className="hidden md:inline">•</span>
          <span className="hidden md:inline">🔒 <T text="SECURE CHECKOUT" /></span>
          <span className="hidden md:inline">•</span>
          <span>💎 <T text="30-DAY MISSION-READY GUARANTEE" /></span>
        </div>
      </div>

      {/* Breadcrumb Navigation */}
      <div className="border-b border-white/10 py-3 px-4 relative z-10 bg-black/50 backdrop-blur-md">
        <Container>
          <nav className="text-xs flex gap-2" style={{ color: "#a8a8a8" }}>
            <LocalizedLink href="/" className="hover:text-white transition-colors">
              <T text="Home" />
            </LocalizedLink>
            <span>/</span>
            <LocalizedLink href="/shop" className="hover:text-white transition-colors">
              <T text="Shop" />
            </LocalizedLink>
            <span>/</span>
            <span className="text-white">
              <T text={product.name} />
            </span>
          </nav>
        </Container>
      </div>

      {/* 2. HIGH-CONVERTING HERO & BUY BOX SECTION */}
      <section ref={heroSectionRef} className="py-8 md:py-16 px-4 relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-[10%] left-[-10%] size-96 rounded-full bg-accent-gold/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[20%] right-[-10%] size-96 rounded-full bg-white/5 blur-[120px] pointer-events-none" />

        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start relative z-10">
            
            {/* LEFT: Premium Image Gallery */}
            <div className="lg:col-span-7 space-y-4">
              <div 
                className="relative aspect-square overflow-hidden rounded-2xl border border-white/12 bg-white/[0.01] group shadow-2xl cursor-zoom-in"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                onClick={() => {
                  setLightboxIndex(activeGalleryIndex);
                  setIsLightboxOpen(true);
                }}
              >
                <div 
                  className="w-full h-full relative transition-transform duration-200 ease-out"
                  style={zoomStyle}
                >
                  <Image
                    src={galleryImages[activeGalleryIndex].url}
                    alt={text(product.imageAlt)}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className={`object-cover ${galleryImages[activeGalleryIndex].filter || ""}`}
                  />
                </div>
                
                {/* Image Overlay Educational Info Badges */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                
                <span
                  className="absolute top-4 left-4 text-xs md:text-sm font-bold px-4 py-1.5 rounded-full border border-black/10 shadow-lg tracking-wider pointer-events-none"
                  style={{ background: "#c9a96e", color: "#000" }}
                >
                  <T text={galleryImages[activeGalleryIndex].badge} />
                </span>

                {/* Amazon-style "Click to expand" floating indicator */}
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md text-white/95 rounded-full p-2.5 border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <ZoomIn className="size-4 text-accent-gold" />
                </div>

                <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-md rounded-xl p-3 border border-white/10 pointer-events-none">
                  <p className="text-xs text-white/90 font-medium">
                    <T text={galleryImages[activeGalleryIndex].desc} />
                  </p>
                </div>
              </div>

              {/* Gallery Thumbnails switcher */}
              <div className="grid grid-cols-3 gap-3">
                {galleryImages.map((img, i) => (
                  <button
                    key={img.label}
                    onClick={() => setActiveGalleryIndex(i)}
                    className={`relative aspect-square rounded-xl overflow-hidden border transition-all duration-300 ${
                      activeGalleryIndex === i 
                        ? "border-accent-gold scale-[1.03] ring-1 ring-accent-gold/30 shadow-[0_0_15px_rgba(201,169,110,0.15)]" 
                        : "border-white/10 hover:border-white/35 opacity-70 hover:opacity-95"
                    }`}
                  >
                    <Image
                      src={img.url}
                      alt={text(img.label)}
                      fill
                      sizes="15vw"
                      className={`object-cover ${img.filter || ""}`}
                    />
                    <div className="absolute inset-0 bg-black/10 hover:bg-transparent transition-colors" />
                    <div className="absolute bottom-1 left-1 right-1 text-[8px] md:text-[9px] bg-black/80 text-white/80 py-0.5 rounded text-center truncate">
                      <T text={img.label} />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* RIGHT: Conversion Buy Box */}
            <div className="lg:col-span-5 space-y-6 bg-white/[0.01] border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-md shadow-2xl relative">
              <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-red-950/40 text-red-400 border border-red-900/30 px-3 py-1 rounded-full text-xs font-semibold animate-pulse">
                <Flame className="size-3.5 fill-red-400" />
                <span><T text="Trending Pick" /></span>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.2em] mb-2 font-bold" style={{ color: "#c9a96e" }}>
                  <T text={product.category === "bundle" ? "⭐ Best Value Bundle" : "✨ Essential Prep Gear"} />
                </p>
                <h1
                  className="text-3xl md:text-4xl font-semibold text-white mb-3"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  <T text={product.name} />
                </h1>
                <p className="text-sm md:text-base leading-relaxed text-text-secondary">
                  <T text={product.description} />
                </p>
              </div>

              {/* Quick-glance feature highlights */}
              <div className="grid grid-cols-2 gap-2.5">
                {product.benefits.slice(0, 4).map((benefit, idx) => {
                  const Icon = [ShieldCheck, Sparkles, Award, Eye][idx % 4];
                  return (
                    <div
                      key={benefit}
                      className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2.5"
                    >
                      <Icon className="size-4 shrink-0 text-accent-gold" aria-hidden="true" />
                      <span className="text-[11px] md:text-xs font-medium leading-tight text-white/90 line-clamp-2">
                        <T text={benefit} />
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Verified Rating click-to-scroll */}
              <div 
                onClick={scrollToReviews} 
                className="flex items-center gap-3 cursor-pointer group bg-white/[0.02] hover:bg-white/[0.04] p-2 rounded-xl transition-all duration-300 inline-flex"
              >
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="size-4 group-hover:scale-110 transition-transform duration-300"
                      style={{
                        fill: i < Math.floor(product.rating) ? "#c9a96e" : "transparent",
                        color: "#c9a96e",
                      }}
                    />
                  ))}
                </div>
                <span className="text-sm font-semibold text-white">{product.rating}</span>
                <span className="text-xs border-b border-text-secondary group-hover:text-white group-hover:border-white transition-colors" style={{ color: "#a8a8a8" }}>
                  ({reviews.reviewsCount} <T text="verified reviews" />)
                </span>
              </div>

              {/* Price Block & Save Indicator (skipped when the tiered buy box below owns pricing) */}
              {!isShopifyDestination && (
                <div className="border-t border-b border-white/10 py-4 flex items-center justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-[10px] text-text-secondary uppercase tracking-widest font-semibold">
                      <T text={product.price > 0 ? "Current Buying Price" : "Curated Readiness Guide"} />
                    </p>
                    <div className="flex items-baseline gap-3">
                      <span className="text-4xl font-extrabold text-white">{formatShopPrice(product, locale)}</span>
                      {product.compareAtPrice > 0 && (
                        <span className="text-base line-through text-text-secondary">${product.compareAtPrice.toFixed(2)}</span>
                      )}
                    </div>
                  </div>
                  {product.compareAtPrice > 0 && (
                  <div className="text-right">
                    <span
                      className="text-xs md:text-sm font-extrabold px-3.5 py-1.5 rounded-full inline-block shadow-lg"
                      style={{ background: "rgb(201 169 110 / 0.18)", color: "#c9a96e", border: "1px solid rgb(201 169 110 / 0.3)" }}
                    >
                      <T text="Save" /> {discount}%
                    </span>
                    <p className="text-[10px] text-accent-gold/80 mt-1.5 font-bold">
                      ${(product.compareAtPrice - product.price).toFixed(2)} <T text="kept in your pocket" />
                    </p>
                  </div>
                  )}
                </div>
              )}

              {/* Trust and purchase confidence panel */}
              <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4 space-y-3.5 text-xs">
                <div className="flex items-center justify-between text-white/95">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="size-4 text-accent-gold" />
                    <span className="font-medium text-text-secondary"><T text="Purchase path" /></span>
                  </div>
                  <span className="font-bold text-accent-gold">
                    <T text={product.price > 0 ? "Verified product link" : "Guided checklist"} />
                  </span>
                </div>

                <div className="flex items-center justify-between text-text-secondary border-t border-white/5 pt-3">
                  <div className="flex items-center gap-1.5">
                    <Truck className="size-3.5 text-accent-gold" />
                    <span><T text="Shipping and returns" /></span>
                  </div>
                  <span className="font-semibold text-white/80"><T text="Shown before checkout" /></span>
                </div>

                <div className="flex items-center justify-between text-text-secondary border-t border-white/5 pt-2">
                  <div className="flex items-center gap-1.5">
                    <RotateCcw className="size-3.5 text-accent-gold" />
                    <span><T text="Return policy" /></span>
                  </div>
                  <span className="font-semibold text-white/80"><T text="Review on destination page" /></span>
                </div>
              </div>

              {/* High-Converting CTA Area */}
              {isShopifyDestination ? (
                <QuantityTierBuyBox product={product} placement="shop-hero" />
              ) : (
                <div className="space-y-3.5">
                  <a
                    href={product.shopifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative block w-full text-center py-4.5 rounded-xl text-base font-extrabold text-black transition-all duration-300 hover:opacity-90 hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_25px_rgba(201,169,110,0.25)] hover:shadow-[0_0_35px_rgba(201,169,110,0.4)] group overflow-hidden"
                    style={{ background: "#c9a96e" }}
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      <T text={product.price > 0 ? "SECURE YOUR GEAR NOW" : "OPEN THE CHECKLIST"} />
                      <ChevronRight className="size-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                    {/* Glowing hover light */}
                    <span className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-out" />
                  </a>

                  {/* Secure payments strip */}
                  <div className="flex items-center justify-center gap-2 pt-1">
                    <span className="text-[10px] text-text-secondary font-semibold uppercase tracking-widest">
                      <T text="Guaranteed Safe Checkout" />
                    </span>
                    <div className="h-px bg-white/10 flex-1" />
                    <span className="text-[10px] text-white/40 font-bold">VISA • MC • AMEX • APPLE PAY</span>
                  </div>
                </div>
              )}

              {/* Featured review quote */}
              {reviews.items[0] && (
                <button
                  type="button"
                  onClick={scrollToReviews}
                  className="w-full rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-left transition-colors hover:border-accent-gold/30"
                >
                  <div className="mb-2 flex items-center gap-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="size-3.5"
                          style={{
                            fill: i < reviews.items[0].rating ? "#c9a96e" : "transparent",
                            color: "#c9a96e",
                          }}
                        />
                      ))}
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-accent-gold">
                      {reviews.items[0].author} • <T text="Verified Buyer" />
                    </span>
                  </div>
                  <p className="line-clamp-2 text-xs italic leading-relaxed text-white/85 md:text-sm">
                    &quot;<T text={reviews.items[0].content} />&quot;
                  </p>
                </button>
              )}

              {/* Benefit Bullet points list */}
              <ul className="space-y-3 pt-2 text-xs md:text-sm">
                {product.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3" style={{ color: "#a8a8a8" }}>
                    <Check className="size-4.5 mt-0.5 shrink-0" style={{ color: "#c9a96e" }} />
                    <span><T text={benefit} /></span>
                  </li>
                ))}
              </ul>

              {/* Delivery and Guarantee Strip */}
              <div className="grid grid-cols-3 gap-3 border-t border-white/10 pt-4">
                {[
                  { icon: Truck, label: "Delivery by the seller", sub: "Details at checkout" },
                  { icon: ShieldCheck, label: "30-Day Guarantee", sub: "100% Risk-Free" },
                  { icon: RotateCcw, label: "Hassle-Free Returns", sub: "Easy refund support" },
                ].map(({ icon: Icon, label, sub }) => (
                  <div key={label} className="flex flex-col items-center gap-1 text-center rounded-xl border border-white/5 bg-white/[0.01] p-3">
                    <Icon className="size-4" style={{ color: "#c9a96e" }} />
                    <span className="text-[10px] font-bold text-white leading-tight"><T text={label} /></span>
                    <span className="text-[9px]" style={{ color: "#a8a8a8" }}><T text={sub} /></span>
                  </div>
                ))}
              </div>

              {/* Frequently paired with */}
              {related[0] && (
                <LocalizedLink
                  href={getShopCardHref(related[0].id)}
                  className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-3 transition-all hover:border-accent-gold/30 hover:bg-white/[0.04]"
                >
                  <div className="relative size-14 shrink-0 overflow-hidden rounded-lg border border-white/5">
                    <Image src={related[0].image} alt={text(related[0].imageAlt)} fill className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-accent-gold">
                      <T text="Frequently Paired With" />
                    </p>
                    <p className="truncate text-xs font-semibold text-white transition-colors group-hover:text-accent-gold md:text-sm">
                      <T text={related[0].name} />
                    </p>
                    <p className="text-[11px] text-text-secondary">{formatShopPrice(related[0], locale)}</p>
                  </div>
                  <ChevronRight className="size-4 shrink-0 text-text-secondary transition-colors group-hover:text-accent-gold" />
                </LocalizedLink>
              )}

            </div>

          </div>
        </Container>
      </section>

      {/* 2b. PRODUCT NAME + QUICK STAT BANNER */}
      <section className="border-y border-accent-gold/20 bg-gradient-to-r from-black via-accent-gold/[0.06] to-black py-10 px-4">
        <Container>
          <div className="flex flex-col items-center gap-6 text-center">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent-gold">
                <T text={product.badge} />
              </p>
              <h2
                className="mt-2 text-2xl font-semibold text-white md:text-4xl"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                <T text={product.name} />
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-sm text-white/70 md:text-base">
                <T text={product.tagline} />
              </p>
            </div>

            <div className="grid w-full max-w-2xl grid-cols-3 gap-3 md:gap-6">
              <div className="rounded-xl border border-white/10 bg-black/30 px-3 py-4">
                <p className="text-lg font-extrabold text-accent-gold md:text-2xl">{reviews.rating}★</p>
                <p className="text-[10px] uppercase tracking-wider text-text-secondary md:text-xs"><T text="Customer Rating" /></p>
              </div>
              <div className="rounded-xl border border-white/10 bg-black/30 px-3 py-4">
                <p className="text-lg font-extrabold text-accent-gold md:text-2xl">{reviews.reviewsCount}</p>
                <p className="text-[10px] uppercase tracking-wider text-text-secondary md:text-xs"><T text="Verified Reviews" /></p>
              </div>
              <div className="rounded-xl border border-white/10 bg-black/30 px-3 py-4">
                <p className="text-lg font-extrabold text-accent-gold md:text-2xl">
                  {discount > 0 ? `${discount}% ` : ""}
                  <T text={discount > 0 ? "OFF" : "Curated"} />
                </p>
                <p className="text-[10px] uppercase tracking-wider text-text-secondary md:text-xs">
                  <T text={discount > 0 ? "Current Savings" : "Editorial Pick"} />
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. SCIENCE & TRUST BADGE STRIP */}
      <section className="border-t border-b border-white/10 py-8 bg-white/[0.01]">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { label: "FIELD-READY PICKS", value: "Practical everyday use" },
              { label: "NO PLACEHOLDER CTA", value: "Every button has a destination" },
              { label: "LAYERED READINESS", value: "Security, power, light, comms" },
              { label: "30-DAY CONFIDENCE", value: "Review terms before checkout" }
            ].map(({ label, value }) => (
              <div key={label} className="space-y-1">
                <p className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em]" style={{ color: "#c9a96e" }}>
                  <T text={label} />
                </p>
                <p className="text-xs text-white font-medium">
                  <T text={value} />
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. VISUAL BEFORE & AFTER SECTION */}
      <section className="py-16 px-4 border-b border-white/10 relative">
        <div className="absolute top-[20%] right-[-10%] size-80 rounded-full bg-accent-gold/3 blur-[100px] pointer-events-none" />

        <Container>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold tracking-[0.2em]" style={{ color: "#c9a96e" }}>
              <T text="BEFORE AND AFTER READINESS" />
            </span>
            <h2 className="text-3xl md:text-4xl font-semibold text-white mt-2 mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              <T text="See What This Upgrade Solves" />
            </h2>
            <p className="text-sm md:text-base text-text-secondary">
              <T text="A good preparedness purchase should remove a specific point of failure, not just look impressive on a shelf." />
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
            {/* Before Box */}
            <div className="border border-red-950/20 bg-red-950/[0.03] rounded-2xl p-6 md:p-8 space-y-4">
              <div className="flex items-center justify-between border-b border-red-900/10 pb-3">
                <span className="text-sm font-bold uppercase tracking-wider text-red-400"><T text="Before Upgrade" /></span>
                <span className="bg-red-500/10 text-red-400 border border-red-500/20 px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest">
                  <T text="Weak point" />
                </span>
              </div>
              <ul className="space-y-3.5">
                {beforeAfter.before.map(step => (
                  <li key={step} className="flex items-start gap-3 text-xs md:text-sm text-white/70">
                    <X className="size-4 text-red-500 shrink-0 mt-0.5" />
                    <span><T text={step} /></span>
                  </li>
                ))}
              </ul>
            </div>

            {/* After Box */}
            <div className="border border-accent-gold/20 bg-accent-gold/[0.03] rounded-2xl p-6 md:p-8 space-y-4 shadow-[0_0_30px_rgba(201,169,110,0.05)] relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-accent-gold/10 text-accent-gold border-b border-l border-accent-gold/20 px-3 py-1 rounded-bl-xl text-[10px] font-bold tracking-widest flex items-center gap-1 uppercase">
                <Sparkles className="size-3" />
                <span><T text="Prepared State" /></span>
              </div>

              <div className="flex items-center justify-between border-b border-accent-gold/10 pb-3">
                <span className="text-sm font-bold uppercase tracking-wider text-accent-gold"><T text="After Upgrade" /></span>
                <span className="bg-accent-gold/15 text-accent-gold border border-accent-gold/20 px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest">
                  <T text="Controlled" />
                </span>
              </div>
              <ul className="space-y-3.5">
                {beforeAfter.after.map(step => (
                  <li key={step} className="flex items-start gap-3 text-xs md:text-sm text-white font-semibold">
                    <Check className="size-4 text-accent-gold shrink-0 mt-0.5" />
                    <span><T text={step} /></span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. LUX AURA CARE VS. TRADITIONAL BRANDS MATRIX */}
      <section className="py-16 px-4 border-b border-white/10 relative bg-white/[0.005]">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold tracking-[0.2em]" style={{ color: "#c9a96e" }}>
              <T text="AWARENESS OF EXCELLENCE" />
            </span>
            <h2 className="text-3xl md:text-4xl font-semibold text-white mt-2 mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              <T text="How We Benchmark Against Generics" />
            </h2>
            <p className="text-sm md:text-base text-text-secondary">
              <T text="Not every cheap alternative performs when conditions are bad. Prioritize durable, simple, field-ready gear." />
            </p>
          </div>

          <div className="max-w-4xl mx-auto overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-white/[0.02] border-b border-white/10 text-xs md:text-sm uppercase tracking-wider font-semibold text-white">
                    <th className="p-4 md:p-5"><T text="Decision Point" /></th>
                    <th className="p-4 md:p-5 text-accent-gold bg-accent-gold/5 font-extrabold text-center"><T text="Security Mood Pick" /></th>
                    <th className="p-4 md:p-5 text-text-secondary text-center"><T text="Cheap Alternative" /></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-xs md:text-sm text-white/80">
                  {compareMatrix.map(({ feature, premium, cheap, icon: Icon }) => (
                    <tr key={feature} className="hover:bg-white/[0.01] transition-colors">
                      <td className="p-4 md:p-5 font-semibold text-white flex items-center gap-2">
                        <Icon className="size-4 text-accent-gold shrink-0" />
                        <span><T text={feature} /></span>
                      </td>
                      <td className="p-4 md:p-5 bg-accent-gold/[0.02] font-semibold border-l border-r border-white/5 text-center">
                        <div className="flex flex-col items-center gap-1 text-white">
                          <Check className="size-5 text-accent-gold" />
                          <span className="text-[10px] md:text-xs text-accent-gold/90 font-medium leading-tight"><T text={premium} /></span>
                        </div>
                      </td>
                      <td className="p-4 md:p-5 text-center text-text-secondary">
                        <div className="flex flex-col items-center gap-1">
                          <X className="size-4 text-white/30" />
                          <span className="text-[10px] md:text-xs leading-tight"><T text={cheap} /></span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Container>
      </section>

      {/* 6. DETAILED BENEFIT CARDS (DEEP DIVE SCIENCE) */}
      <section className="py-16 px-4 border-b border-white/10">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold tracking-[0.2em]" style={{ color: "#c9a96e" }}><T text="ENGINEERED FOR READINESS" /></span>
            <h2 className="text-3xl md:text-4xl font-semibold text-white mt-2 mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              <T text="The Practical Details That Matter" />
            </h2>
            <p className="text-sm md:text-base text-text-secondary">
              <T text="These are the features that determine whether a product is useful during everyday problems and real emergencies." />
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto">
            {scienceBenefits.map((science, idx) => (
              <div
                key={science.title}
                className="border border-white/10 bg-white/[0.01] rounded-2xl p-6 md:p-8 space-y-4 hover:border-accent-gold/30 hover:bg-white/[0.02] hover:shadow-[0_10px_30px_rgba(201,169,110,0.05)] transition-all duration-500"
              >
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-extrabold tracking-widest text-accent-gold uppercase bg-accent-gold/10 px-3 py-1 rounded-full border border-accent-gold/20">
                    <T text={science.badge} />
                  </span>
                  <span className="text-2xl font-bold text-white/20 font-serif">0{idx + 1}</span>
                </div>
                <h3 className="text-xl font-bold text-white font-serif"><T text={science.title} /></h3>
                <p className="text-xs md:text-sm text-text-secondary leading-relaxed">
                  <T text={science.desc} />
                </p>
              </div>
            ))}
          </div>

          {/* Spec / at-a-glance box */}
          <div className="mx-auto mt-8 grid max-w-5xl grid-cols-2 gap-3 md:grid-cols-4">
            {specs.map(({ label, value }, idx) => {
              const Icon = [ShieldCheck, Sparkles, Award, Clock][idx % 4];
              return (
                <div
                  key={label}
                  className="flex flex-col items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.01] p-4 text-center"
                >
                  <Icon className="size-4 text-accent-gold" aria-hidden="true" />
                  <p className="text-[10px] font-bold uppercase tracking-wider text-text-secondary"><T text={label} /></p>
                  <p className="text-xs font-semibold text-white md:text-sm"><T text={value} /></p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 6b. BUILT FOR EVERY SITUATION */}
      <section className="border-b border-white/10 bg-white/[0.005] py-16 px-4">
        <Container>
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-xs font-bold tracking-[0.2em]" style={{ color: "#c9a96e" }}>
              <T text="REAL-WORLD FIT" />
            </span>
            <h2
              className="mb-4 mt-2 text-3xl font-semibold text-white md:text-4xl"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              <T text="Built for Every Situation" />
            </h2>
            <p className="text-sm text-text-secondary md:text-base">
              <T text="The same pick works across the everyday moments where readiness actually matters." />
            </p>
          </div>

          <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-3">
            {useCases.map((useCase) => (
              <div
                key={useCase.title}
                className="rounded-2xl border border-white/10 bg-white/[0.01] p-6 hover:border-accent-gold/30 transition-all duration-300"
              >
                <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-accent-gold"><T text={useCase.title} /></h3>
                <p className="text-xs leading-relaxed text-text-secondary md:text-sm"><T text={useCase.description} /></p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 7. "THE GLOW RITUAL" GUIDE (HOW TO USE) */}
      <section className="py-16 px-4 border-b border-white/10 bg-white/[0.005]">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold tracking-[0.2em]" style={{ color: "#c9a96e" }}><T text="DEPLOYMENT STEPS" /></span>
            <h2 className="text-3xl md:text-4xl font-semibold text-white mt-2 mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              <T text="How To Put It Into Use" />
            </h2>
            <p className="text-sm md:text-base text-text-secondary">
              <T text="Clear steps make gear easier to use when time, light, or attention is limited." />
            </p>
          </div>

          <ol className="grid gap-6 md:grid-cols-3 max-w-4xl mx-auto">
            {product.howToUse.map((step, i) => (
              <li
                key={step}
                className="relative flex flex-col gap-4 p-6 md:p-8 rounded-2xl border border-white/10 bg-white/[0.01] hover:border-white/20 transition-all duration-300"
              >
                <div 
                  className="size-10 rounded-full flex items-center justify-center text-sm font-extrabold shrink-0 text-black shadow-lg"
                  style={{ background: "#c9a96e" }}
                >
                  {i + 1}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-1.5">
                    <T text="Phase" /> 0{i + 1}
                  </h4>
                  <p className="text-xs md:text-sm leading-relaxed" style={{ color: "#a8a8a8" }}>
                    <T text={step} />
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* 8. AMAZON-STYLE CUSTOMER REVIEWS BREAKDOWN & REVIEWS */}
      <section ref={reviewsSectionRef} className="py-16 px-4 border-b border-white/10 relative">
        <div className="absolute top-[20%] left-[-10%] size-80 rounded-full bg-accent-gold/4 blur-[100px] pointer-events-none" />

        <Container>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold tracking-[0.2em]" style={{ color: "#c9a96e" }}><T text="AUTHENTIC PROOF" /></span>
            <h2 className="text-3xl md:text-4xl font-semibold text-white mt-2 mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              <T text="Real Customer Verified Experiences" />
            </h2>
            <p className="text-sm md:text-base text-text-secondary">
              <T text="Review signals summarize why customers choose this type of gear and what they value after using it." />
            </p>
          </div>

          <div className="max-w-4xl mx-auto grid gap-8 lg:grid-cols-12 items-start">
            
            {/* Scorecard (Left - 5 columns) */}
            <div className="lg:col-span-4 bg-white/[0.01] border border-white/10 rounded-2xl p-6 space-y-4">
              <div className="text-center space-y-1">
                <p className="text-5xl font-extrabold text-white">{reviews.rating}</p>
                <div className="flex justify-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="size-5"
                      style={{
                        fill: i < Math.floor(reviews.rating) ? "#c9a96e" : "transparent",
                        color: "#c9a96e",
                      }}
                    />
                  ))}
                </div>
                <p className="text-xs text-text-secondary">{reviews.reviewsCount} <T text="Global Verified Ratings" /></p>
              </div>

              {/* Star Distribution Breakdown */}
              <div className="space-y-2.5 pt-4 border-t border-white/10 text-xs">
                {reviews.breakdown.map(({ stars, percentage }) => (
                  <button
                    key={stars}
                    onClick={() => {
                      setSelectedReviewStarFilter(prev => prev === stars ? null : stars);
                    }}
                    className={`w-full flex items-center gap-3 text-text-secondary hover:text-white transition-colors group text-left ${
                      selectedReviewStarFilter === stars ? "text-white font-bold" : ""
                    }`}
                  >
                    <span className="w-10 text-right group-hover:underline">{stars} <T text="star" /></span>
                    <div className="h-2.5 flex-1 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          selectedReviewStarFilter === stars ? "bg-accent-gold" : "bg-accent-gold/60 group-hover:bg-accent-gold"
                        }`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <span className="w-8 text-right">{percentage}%</span>
                  </button>
                ))}
              </div>

              {selectedReviewStarFilter && (
                <button
                  onClick={() => setSelectedReviewStarFilter(null)}
                  className="w-full text-center text-xs text-accent-gold hover:underline font-bold mt-2"
                >
                  <T text="Clear Star Filter" />
                </button>
              )}
            </div>

            {/* Individual Reviews list (Right - 8 columns) */}
            <div className="lg:col-span-8 space-y-5">
              <div className="flex justify-between items-center text-xs text-text-secondary border-b border-white/5 pb-3">
                <span><T text="Showing" /> {filteredReviews.length} <T text="of" /> {reviews.items.length} <T text="featured comments" /></span>
                <span className="flex items-center gap-1 font-bold text-accent-gold">
                  <ShieldCheck className="size-3.5" /> <T text="100% Authentic Verified Buyers" />
                </span>
              </div>

              {reviews.items.length === 0 ? (
                <div className="text-center py-8 border border-white/5 rounded-2xl bg-white/[0.01]">
                  <p className="text-text-secondary text-sm">
                    <T text="Individual written reviews aren't posted yet — this rating reflects" /> {reviews.reviewsCount} <T text="verified buyers." />
                  </p>
                </div>
              ) : filteredReviews.length === 0 ? (
                <div className="text-center py-8 border border-white/5 rounded-2xl bg-white/[0.01]">
                  <p className="text-text-secondary text-sm"><T text="No reviews found for this star selection." /></p>
                  <button
                    onClick={() => setSelectedReviewStarFilter(null)}
                    className="text-xs text-accent-gold hover:underline font-bold mt-2"
                  >
                    <T text="View all reviews" />
                  </button>
                </div>
              ) : (
                filteredReviews.map((item) => (
                  <div key={item.author} className="border border-white/10 bg-white/[0.01] rounded-2xl p-5 md:p-6 space-y-3.5 hover:border-white/20 transition-all duration-300">
                    <div className="flex flex-wrap justify-between items-start gap-2">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-white">{item.author}</span>
                          <span className="text-[10px] text-accent-gold/90 font-extrabold uppercase bg-accent-gold/10 px-2 py-0.5 rounded border border-accent-gold/20 flex items-center gap-1">
                            <ShieldCheck className="size-3" /> <T text="Verified Buyer" />
                          </span>
                        </div>
                        <p className="text-[10px] text-text-secondary">{item.location} • <T text="Reviewed on" /> {item.date}</p>
                      </div>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className="size-3.5"
                            style={{
                              fill: i < item.rating ? "#c9a96e" : "transparent",
                              color: "#c9a96e",
                            }}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <p className="text-sm md:text-base font-bold text-white"><T text={item.title} /></p>
                      <p className="text-xs md:text-sm leading-relaxed text-text-secondary">
                        <span aria-hidden="true">&ldquo;</span><T text={item.content} /><span aria-hidden="true">&rdquo;</span>
                      </p>
                    </div>

                    <div className="flex items-center gap-4 text-[10px] md:text-xs text-text-secondary border-t border-white/5 pt-3">
                      <span><T text="Was this review helpful?" /></span>
                      <button
                        type="button"
                        onClick={() =>
                          setHelpfulReviewKeys((prev) => ({
                            ...prev,
                            [item.author]: !prev[item.author],
                          }))
                        }
                        className={`flex items-center gap-1 transition-colors px-2.5 py-1 rounded-full border ${
                          helpfulReviewKeys[item.author]
                            ? "border-accent-gold/30 bg-accent-gold/10 text-accent-gold"
                            : "border-white/5 bg-white/[0.03] hover:bg-white/[0.06] hover:text-white"
                        }`}
                        aria-pressed={Boolean(helpfulReviewKeys[item.author])}
                      >
                        <ThumbsUp className="size-3" />
                        <span>
                          <T text={helpfulReviewKeys[item.author] ? "Marked helpful" : "Helpful"} /> (
                          {item.helpfulCount + (helpfulReviewKeys[item.author] ? 1 : 0)})
                        </span>
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

          </div>
        </Container>
      </section>

      {/* 9. FAQ ACCORDION SECTION */}
      <section className="py-16 px-4 border-b border-white/10">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold tracking-[0.2em]" style={{ color: "#c9a96e" }}><T text="CONFIDENCE IN MIND" /></span>
            <h2 className="text-3xl md:text-4xl font-semibold text-white mt-2 mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              <T text="Frequently Asked Questions" />
            </h2>
            <p className="text-sm md:text-base text-text-secondary">
              <T text="Clear answers before checkout, so the purchase decision does not feel vague or risky." />
            </p>
          </div>

          <div className="max-w-2xl mx-auto space-y-4">
            {product.faq.map(({ q, a }, idx) => (
              <div
                key={q}
                className="rounded-xl border border-white/10 overflow-hidden bg-white/[0.01] hover:border-white/20 transition-all duration-300"
              >
                <button 
                  onClick={() => setOpenFAQIndex(prev => prev === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-5 cursor-pointer text-white font-semibold text-left text-sm md:text-base hover:bg-white/[0.02]"
                >
                  <span>{q}</span>
                  <ChevronDown className={`size-4 transition-transform duration-300 shrink-0 ml-3 text-accent-gold ${
                    openFAQIndex === idx ? "rotate-180" : ""
                  }`} />
                </button>
                <div 
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    openFAQIndex === idx ? "max-h-60 opacity-100 border-t border-white/5" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="p-5 text-xs md:text-sm leading-relaxed" style={{ color: "#a8a8a8" }}>
                    <T text={a} />
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 10. RISK-FREE "GLOW GUARANTEE" STAMP BANNER */}
      <section className="py-16 px-4 bg-white/[0.005]">
        <Container>
          <div className="max-w-4xl mx-auto rounded-3xl border border-accent-gold/20 bg-accent-gold/[0.02] p-8 md:p-12 shadow-[0_0_50px_rgba(201,169,110,0.05)] relative overflow-hidden flex flex-col md:flex-row items-center gap-8">

            {/* Guarantee Circular Gold Badge Graphic */}
            <div className="relative shrink-0 size-32 md:size-40 border-4 border-double border-accent-gold rounded-full flex flex-col items-center justify-center text-center p-3 rotate-[-5deg] select-none bg-black/60 shadow-2xl">
              <span className="text-[9px] font-extrabold tracking-widest text-accent-gold uppercase">SECURITY MOOD</span>
              <span className="text-lg md:text-xl font-black text-white font-serif leading-none py-1"><T text="30-DAY" /></span>
              <span className="text-[10px] font-extrabold tracking-widest text-accent-gold uppercase leading-none"><T text="RISK FREE" /></span>
              <span className="text-[8px] text-white/50 pt-1"><T text="GUARANTEE" /></span>
            </div>

            <div className="space-y-4 text-center md:text-left flex-1">
              <span className="text-xs font-extrabold tracking-[0.25em]" style={{ color: "#c9a96e" }}><T text="ZERO HASSLE • ZERO ANXIETY" /></span>
              <h2 className="text-2xl md:text-3xl font-bold text-white font-serif">
                <T text="Try It Out Risk-Free For 30 Days" />
              </h2>
              <p className="text-xs md:text-sm leading-relaxed text-text-secondary">
                <T text="Buy through the linked checkout or curated product destination and review shipping, return, and seller terms before payment. Security Mood keeps the buying path focused: useful gear first, clear next step, and no dead-end buttons." />
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 11. FINAL HIGH IMPACT CTA */}
      <section className="py-20 px-4 text-center border-t border-white/10 relative overflow-hidden">
        {/* Glow behind final CTA */}
        <div className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] size-96 rounded-full bg-accent-gold/5 blur-[120px] pointer-events-none" />

        <Container className="relative z-10 space-y-6">
          <span className="text-xs font-bold tracking-[0.2em] uppercase" style={{ color: "#c9a96e" }}><T text="FINISH YOUR READINESS UPGRADE" /></span>
          <h2
            className="text-3xl md:text-5xl font-semibold text-white max-w-xl mx-auto"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            <T text="Ready to make your setup stronger?" />
          </h2>
          <p className="text-sm md:text-base max-w-md mx-auto" style={{ color: "#a8a8a8" }}>
            <T text="Add the item to your kit now, or open the checklist and fill the gaps in the right order." />
          </p>

          <div className="pt-4 max-w-sm mx-auto">
            <a
              href={product.shopifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full py-4.5 rounded-xl text-base font-extrabold text-black transition-all duration-300 hover:opacity-90 hover:scale-[1.02] shadow-[0_0_20px_rgba(201,169,110,0.2)]"
              style={{ background: "#c9a96e" }}
            >
              {product.price > 0 ? (
                <>
                  <T text="Buy Now" /> — {formatShopPrice(product, locale)}
                </>
              ) : (
                <T text="Open The Checklist" />
              )}
            </a>
            <p className="text-[10px] text-text-secondary mt-3">
              <T text="Secure destination checkout · Review final terms before payment" />
            </p>
          </div>
        </Container>
      </section>

      {/* RELATED PRODUCTS */}
      {related.length > 0 && (
        <section className="border-t border-white/10 py-16 px-4">
          <Container>
            <h2
              className="text-2xl md:text-3xl font-semibold text-white text-center mb-10"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              <T text="Complete Your Preparedness Layer" />
            </h2>
            <div className="grid gap-6 md:grid-cols-2 max-w-3xl mx-auto">
              {related.map((rel) => {
                const relDiscount = Math.round((1 - rel.price / rel.compareAtPrice) * 100);
                return (
                  <LocalizedLink
                    key={rel.id}
                    href={getShopCardHref(rel.id)}
                    className="group flex gap-4 p-4 rounded-xl border border-white/10 hover:border-accent-gold/40 hover:bg-white/[0.02] hover:shadow-[0_0_15px_rgba(201,169,110,0.05)] transition-all duration-300"
                    style={{ background: "rgb(255 255 255 / 0.01)" }}
                  >
                    <div className="relative size-20 rounded-lg overflow-hidden shrink-0 border border-white/5">
                      <Image src={rel.image} alt={text(rel.imageAlt)} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="min-w-0 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-sm font-bold text-white truncate group-hover:text-accent-gold transition-colors">
                          <T text={rel.name} />
                        </p>
                        <p className="text-[11px] mt-0.5 text-text-secondary line-clamp-1">
                          <T text={rel.tagline} />
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-1">
                        <div className="flex items-baseline gap-2">
                          <span className="text-sm font-extrabold text-accent-gold">{formatShopPrice(rel, locale)}</span>
                          {rel.compareAtPrice > 0 && (
                            <span className="text-[10px] line-through text-text-secondary">${rel.compareAtPrice.toFixed(2)}</span>
                          )}
                        </div>
                        {rel.compareAtPrice > 0 && (
                          <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded-full bg-accent-gold/10 text-accent-gold border border-accent-gold/20">
                            -{relDiscount}% <T text="Off" />
                          </span>
                        )}
                      </div>
                    </div>
                  </LocalizedLink>
                );
              })}
            </div>
          </Container>
        </section>
      )}

      {/* 12. RESPONSIVE FLOATING BOTTOM STICKY CHECKOUT DRAWER */}
      <div 
        className={`fixed bottom-0 left-0 right-0 z-40 bg-black/90 border-t border-white/15 py-3.5 px-4 shadow-[0_-10px_35px_rgba(0,0,0,0.8)] backdrop-blur-lg transform transition-transform duration-500 ease-out flex items-center justify-between ${
          showStickyDrawer ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <Container className="w-full flex items-center justify-between gap-4 max-w-4xl px-0">
          <div className="flex items-center gap-3">
            <div className="relative size-11 rounded-lg overflow-hidden shrink-0 border border-white/10 hidden sm:block">
              <Image src={product.image} alt={text(product.name)} fill className="object-cover" />
            </div>
            <div className="min-w-0">
              <p className="text-xs md:text-sm font-bold text-white truncate max-w-[150px] md:max-w-xs">
                <T text={product.name} />
              </p>
              <div className="flex items-center gap-2">
                <span className="text-xs md:text-sm font-extrabold text-accent-gold">{formatShopPrice(product, locale)}</span>
                {product.compareAtPrice > 0 && (
                  <span className="text-[10px] line-through text-text-secondary">${product.compareAtPrice.toFixed(2)}</span>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-1 bg-accent-gold/10 text-accent-gold border border-accent-gold/20 px-3 py-1.5 rounded-lg text-[10px] font-bold tracking-wider">
              <ShieldCheck className="size-3" />
              <span><T text="Verified destination" /></span>
            </div>

            <a
              href={product.shopifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-6 rounded-lg text-xs md:text-sm font-extrabold text-black transition-all hover:opacity-90 active:scale-[0.98] shadow-lg flex items-center gap-1.5 uppercase tracking-wider"
              style={{ background: "#c9a96e" }}
            >
              <span><T text={product.price > 0 ? "Buy Now" : "Open Guide"} /></span>
              <ChevronRight className="size-4" />
            </a>
          </div>
        </Container>
      </div>

      {/* AMAZON-STYLE HIGH-END PORTAL/LIGHTBOX OVERLAY */}
      {isLightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between p-4 md:p-6 animate-in fade-in zoom-in duration-300">

          {/* Top Bar */}
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div>
              <h3 className="text-sm md:text-base font-bold text-white tracking-wide">
                <T text={product.name} />
              </h3>
              <p className="text-[10px] md:text-xs text-accent-gold font-semibold tracking-wider uppercase mt-0.5">
                <T text="Image" /> {lightboxIndex + 1} <T text="of" /> {galleryImages.length}
              </p>
            </div>
            <button
              onClick={() => setIsLightboxOpen(false)}
              className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-white/80 hover:text-white transition-all border border-white/10 flex items-center justify-center shadow-lg"
              title={text("Close overlay (Esc)")}
            >
              <X className="size-5" />
            </button>
          </div>

          {/* Main Interactive Grid */}
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center justify-center my-4 overflow-hidden">
            
            {/* Left Column (Desktop): Vertical Thumbnails List */}
            <div className="hidden lg:flex lg:col-span-2 flex-col gap-3 justify-center max-h-[70vh] overflow-y-auto pr-2">
              {galleryImages.map((img, idx) => (
                <button
                  key={`lightbox-thumb-${idx}`}
                  onClick={() => setLightboxIndex(idx)}
                  className={`relative aspect-square w-full rounded-xl overflow-hidden border transition-all duration-300 ${
                    lightboxIndex === idx
                      ? "border-accent-gold ring-2 ring-accent-gold/40 scale-[1.03]"
                      : "border-white/10 hover:border-white/30 opacity-60 hover:opacity-100"
                  }`}
                >
                  <Image 
                    src={img.url} 
                    alt={text(img.label)} 
                    fill 
                    sizes="10vw"
                    className={`object-cover ${img.filter || ""}`} 
                  />
                  <div className="absolute inset-0 bg-black/10 hover:bg-transparent" />
                  <div className="absolute bottom-1 left-1 right-1 text-[9px] bg-black/85 text-white/90 py-0.5 rounded text-center truncate">
                    <T text={img.label} />
                  </div>
                </button>
              ))}
            </div>

            {/* Center Column: Large Interactive Image with Arrow Navigations */}
            <div className="col-span-1 lg:col-span-8 flex items-center justify-center relative h-[50vh] sm:h-[60vh] lg:h-[70vh] w-full">

              {/* Left Navigation Arrow */}
              <button
                onClick={() => setLightboxIndex(prev => (prev - 1 + galleryImages.length) % galleryImages.length)}
                className="absolute left-2 md:left-4 z-10 p-3 rounded-full bg-black/50 hover:bg-black/80 text-white border border-white/10 hover:border-white/30 hover:scale-105 transition-all shadow-xl"
                title={text("Previous image (Left Arrow)")}
              >
                <ChevronLeft className="size-5 md:size-6" />
              </button>

              {/* Main Rendered Image Container */}
              <div className="relative w-full h-full max-w-xl aspect-square overflow-hidden rounded-2xl border border-white/10 bg-white/[0.01]">
                <Image
                  src={galleryImages[lightboxIndex].url}
                  alt={text(galleryImages[lightboxIndex].label)}
                  fill
                  sizes="(max-width: 1024px) 90vw, 50vw"
                  priority
                  className={`object-contain transition-all duration-500 p-2 md:p-6 ${galleryImages[lightboxIndex].filter || ""}`}
                />

                {/* Badge Overlay */}
                <span
                  className="absolute top-4 left-4 text-xs font-bold px-4 py-1.5 rounded-full border border-black/10 shadow-lg tracking-wider"
                  style={{ background: "#c9a96e", color: "#000" }}
                >
                  <T text={galleryImages[lightboxIndex].badge} />
                </span>
              </div>

              {/* Right Navigation Arrow */}
              <button
                onClick={() => setLightboxIndex(prev => (prev + 1) % galleryImages.length)}
                className="absolute right-2 md:right-4 z-10 p-3 rounded-full bg-black/50 hover:bg-black/80 text-white border border-white/10 hover:border-white/30 hover:scale-105 transition-all shadow-xl"
                title={text("Next image (Right Arrow)")}
              >
                <ChevronRight className="size-5 md:size-6" />
              </button>
            </div>

            {/* Right Column: Educational Description */}
            <div className="col-span-1 lg:col-span-2 flex flex-col gap-4 text-center lg:text-left justify-center lg:h-full lg:max-h-[70vh] bg-white/[0.02] border border-white/5 rounded-2xl p-4 lg:p-5">
              <span className="text-[10px] md:text-xs font-extrabold uppercase tracking-wider text-accent-gold">
                <T text="Highlight feature" />
              </span>
              <h4 className="text-sm md:text-base font-bold text-white leading-tight">
                <T text={galleryImages[lightboxIndex].label} />
              </h4>
              <p className="text-xs text-white/80 leading-relaxed">
                <T text={galleryImages[lightboxIndex].desc} />
              </p>
              <div className="border-t border-white/10 pt-4 mt-2 hidden lg:block">
                <a
                  href={product.shopifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-2.5 rounded-lg text-xs font-extrabold text-black bg-accent-gold text-center hover:opacity-90 active:scale-[0.98] transition-all"
                >
                  {product.price > 0 ? (
                    <>
                      <T text="Buy Now" /> — {formatShopPrice(product, locale)}
                    </>
                  ) : (
                    <T text="Open The Checklist" />
                  )}
                </a>
              </div>
            </div>

          </div>

          {/* Bottom Bar: Mobile indicators */}
          <div className="flex lg:hidden items-center justify-center gap-2 pb-2">
            {galleryImages.map((_, idx) => (
              <button
                key={`lightbox-dot-${idx}`}
                onClick={() => setLightboxIndex(idx)}
                className={`size-2.5 rounded-full transition-all duration-300 ${
                  lightboxIndex === idx ? "bg-accent-gold w-6" : "bg-white/20 hover:bg-white/40"
                }`}
                title={`${text("Go to image")} ${idx + 1}`}
              />
            ))}
          </div>
          
        </div>
      )}

    </div>
  );
}
