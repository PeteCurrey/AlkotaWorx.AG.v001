"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Zap, Sun, ShieldCheck, Compass, Lightbulb, Wifi } from "lucide-react";

interface Supplier {
  name: string;
  sub: string;
  icon: React.ReactNode;
  description: string;
  spec: string;
}

export default function SupplierGrid() {
  const gridRef = useRef<HTMLDivElement>(null);

  const suppliers: Supplier[] = [
    {
      name: "Victron Energy",
      sub: "Smart Power Systems",
      icon: <Zap className="w-8 h-8 text-[#E1701A]" />,
      description: "Laboratory-grade power grids utilizing dual 3000VA MultiPlus-II inverters, smart shunts, and Cerbo GX touch interfaces.",
      spec: "1000Ah Lithium Capacity",
    },
    {
      name: "Webasto Heating",
      sub: "HVAC & Thermal Control",
      icon: <Sun className="w-8 h-8 text-[#00529B]" />,
      description: "Thermostatically-controlled diesel auxiliary air and water heaters supplying hydronic floor zones.",
      spec: "Dual-Zone Climate Control",
    },
    {
      name: "Fogstar Lithium",
      sub: "Expedition Batteries",
      icon: <ShieldCheck className="w-8 h-8 text-[#4EAD61]" />,
      description: "UK-certified LiFePO4 traction cells with custom active cell balancing and heating capabilities for freezing overlanding.",
      spec: "IP67 Waterproof Cells",
    },
    {
      name: "Van Compass",
      sub: "Overland Suspension",
      icon: <Compass className="w-8 h-8 text-[#C49A3C]" />,
      description: "Stage 3 adjustable Falcon reservoir shocks, high-clearance leaf packs, and chassis armor reinforcement.",
      spec: "3.5-Ton Upgraded GVM",
    },
    {
      name: "Lazer Lamps",
      sub: "High-Output Lighting",
      icon: <Lightbulb className="w-8 h-8 text-[#FFFFFF]" />,
      description: "Aerodynamic roof-integrated Triple-R spot arrays delivering dual-zone illumination beyond 800 meters.",
      spec: "24,000 Lumens Output",
    },
    {
      name: "Starlink Connectivity",
      sub: "Global Satellite Comms",
      icon: <Wifi className="w-8 h-8 text-[#00A1E4]" />,
      description: "Flat-mount high-performance arrays integrated flush into roof skins. Seamless global handoffs in motion.",
      spec: "220Mbps Remote Bandwidth",
    },
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".supplier-card",
        { opacity: 0, scale: 0.95 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {suppliers.map((supplier) => (
        <div
          key={supplier.name}
          className="supplier-card bg-pine/30 border border-sage/20 p-8 flex flex-col justify-between plywood-edge group transition-all duration-500 hover:bg-pine/60 hover:border-brass/30 clickable"
        >
          {/* Logo Brand Header */}
          <div>
            <div className="flex items-center justify-between mb-6">
              {/* Grayscale to full color transition container */}
              <div className="filter grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500">
                {supplier.icon}
              </div>
              <span className="font-technical text-[10px] text-brass group-hover:bg-brass group-hover:text-obsidian px-2.5 py-1 border border-brass/20 transition-all">
                {supplier.spec}
              </span>
            </div>
            
            <h4 className="font-display text-2xl text-chalk mb-1 group-hover:text-brass transition-colors duration-300">
              {supplier.name}
            </h4>
            <span className="font-technical text-[11px] text-mist tracking-wider uppercase block mb-4">
              {supplier.sub}
            </span>
            
            <p className="font-sans text-[13.5px] text-parchment font-light leading-relaxed">
              {supplier.description}
            </p>
          </div>

          {/* Action Footer Indicator */}
          <div className="mt-6 pt-4 border-t border-pine/30 flex justify-between items-center">
            <span className="font-technical text-[10px] text-mist tracking-widest uppercase">
              SPECIFIED IN BUILDS
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-brass group-hover:scale-150 transition-transform duration-300" />
          </div>
        </div>
      ))}
    </div>
  );
}
