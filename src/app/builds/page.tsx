"use client";

import { useState } from "react";
import BuildCard from "@/components/ui/BuildCard";

const allBuilds = [
  {
    slug: "land-nomad",
    name: "The Land Nomad",
    category: "Expedition",
    image: "https://images.unsplash.com/photo-1527786477400-66738aed962e?auto=format&fit=crop&q=80&w=800",
    baseVehicle: "Mercedes Sprinter 4x4 LWB",
    price: "£142,000",
  },
  {
    slug: "stealth-voyager",
    name: "Stealth Voyager",
    category: "Stealth",
    image: "https://images.unsplash.com/photo-1546955870-9fc7f1f14def?auto=format&fit=crop&q=80&w=800",
    baseVehicle: "MAN TGE 3.180 4x4",
    price: "£118,000",
  },
  {
    slug: "peak-edition",
    name: "The Peak Edition",
    category: "Overland",
    image: "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&q=80&w=800",
    baseVehicle: "VW Crafter Trendline AWD",
    price: "£126,000",
  },
  {
    slug: "overland-tourer",
    name: "Overland Tourer",
    category: "Luxury Touring",
    image: "https://images.unsplash.com/photo-1496302662116-35cc4f36df92?auto=format&fit=crop&q=80&w=800",
    baseVehicle: "Ford Transit Trail AWD",
    price: "£112,000",
  },
  {
    slug: "alpine-expedition",
    name: "Alpine Horizon",
    category: "Expedition",
    image: "https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&q=80&w=800",
    baseVehicle: "Mercedes Sprinter 4x4 MWB",
    price: "£134,000",
  },
  {
    slug: "cotswold-minimalist",
    name: "Cotswold Dweller",
    category: "Stealth",
    image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&q=80&w=800",
    baseVehicle: "MAN TGE 3.140 FWD",
    price: "£96,000",
  },
];

const categories = ["All", "Expedition", "Stealth", "Overland", "Luxury Touring"];

export default function BuildsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredBuilds = selectedCategory === "All"
    ? allBuilds
    : allBuilds.filter(b => b.category === selectedCategory);

  return (
    <div className="py-16 md:py-24 px-6 md:px-12 bg-obsidian">
      <div className="max-w-7xl mx-auto">
        
        {/* Editorial Title Section */}
        <div className="max-w-3xl mb-16 md:mb-20">
          <span className="font-technical text-xs text-brass tracking-widest uppercase block mb-2">
            DESIGN COMMISSION PORTFOLIO
          </span>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-chalk leading-tight mb-4">
            Bespoke Expedition Shelters
          </h1>
          <p className="font-sans text-[15px] sm:text-[17px] text-parchment font-light leading-relaxed">
            Browse our catalog of past commissions. Each vehicle represents a unique spatial layout, specifically configured to match the structural payload constraints and lifestyle requirements of our clients.
          </p>
        </div>

        {/* Filter Navigation Bar */}
        <div className="flex flex-wrap items-center gap-3 pb-8 border-b border-pine mb-12">
          <span className="font-technical text-[10px] text-mist tracking-widest uppercase mr-4">
            FILTER SPEC:
          </span>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`font-sans text-xs uppercase tracking-widest px-4 py-2 border transition-all duration-300 clickable ${
                selectedCategory === category
                  ? "bg-brass text-obsidian border-brass"
                  : "bg-transparent text-chalk border-sage/30 hover:border-brass/50"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Dynamic Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 transition-opacity duration-300">
          {filteredBuilds.length > 0 ? (
            filteredBuilds.map((build) => (
              <div key={build.slug} className="animate-pulse-once">
                <BuildCard build={build} />
              </div>
            ))
          ) : (
            <div className="col-span-2 py-20 text-center border border-dashed border-sage/20">
              <span className="font-technical text-sm text-mist uppercase tracking-widest">
                NO ALIGNED COMMISSIONS FOUND
              </span>
            </div>
          )}
        </div>

        {/* Dynamic Bottom Note */}
        <div className="mt-20 border-t border-pine pt-12 text-center max-w-xl mx-auto">
          <span className="font-technical text-[10px] text-brass tracking-widest uppercase block mb-2">
            BESPOKE COMMISSIONS ONLY
          </span>
          <p className="font-sans text-[13px] text-mist font-light leading-relaxed">
            All designs are fully customized for each client. AlkotaWorx does not supply production-line layouts or DIY components. Every build is numbered and certified.
          </p>
        </div>

      </div>
    </div>
  );
}
