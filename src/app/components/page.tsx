import { ShieldCheck, Compass, Lightbulb, Zap, Sun, Wifi } from "lucide-react";
import Link from "next/link";
import SupplierGrid from "@/components/ui/SupplierGrid";

// Structured Product Schemas for SEO spiders
const schemaData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      "name": "Victron Energy Van Electrical System Integration",
      "description": "Premium multi-battery off-grid electrical bus integrating Victron MultiPlus-II 3000VA smart inverters and Fogstar LiFePO4 cells.",
      "brand": {
        "@type": "Brand",
        "name": "Victron Energy"
      },
      "category": "Campervan Electrical"
    },
    {
      "@type": "Product",
      "name": "Webasto Hydronic Heating System",
      "description": "Multi-zone underfloor diesel hydronic heating system engineered by Webasto for freezing overlanding expeditions.",
      "brand": {
        "@type": "Brand",
        "name": "Webasto"
      },
      "category": "Campervan HVAC"
    }
  ]
};

export default function ComponentsPage() {
  return (
    <div className="py-16 md:py-24 px-6 md:px-12 bg-obsidian">
      {/* Schema Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      <div className="max-w-7xl mx-auto">
        
        {/* Page Header */}
        <div className="max-w-3xl mb-16 md:mb-20">
          <span className="font-technical text-xs text-brass tracking-widest uppercase block mb-2">
            ENGINEERING SPECIFICATION
          </span>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-chalk leading-tight mb-4">
            Component Architecture
          </h1>
          <p className="font-sans text-[15px] sm:text-[17px] text-parchment font-light leading-relaxed">
             We do not cut corners. We do not use residential parts or budget alternatives. AlkotaWorx builds utilize industrial, marine, and aviation-grade specifications to ensure your campervan remains secure, insulated, and fully functional in extreme environments.
          </p>
        </div>

        {/* Suppliers Interactive Grid */}
        <div className="mb-24">
          <div className="mb-12 border-b border-pine pb-4">
            <span className="font-technical text-xs text-brass tracking-widest uppercase">
              RECOGNIZED SYSTEM GROUPS
            </span>
          </div>
          <SupplierGrid />
        </div>

        {/* Dense Technical Monospace Specifications Tables */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-20">
          
          {/* Table 1: Electrical System Specs */}
          <div className="bg-pine/10 border border-sage/20 p-8 plywood-edge">
            <h3 className="font-display text-2xl text-chalk mb-6 border-b border-pine pb-4">
              Electrical Grid Parameters
            </h3>
            <div className="flex flex-col gap-4 font-technical text-xs">
              <div className="flex justify-between py-2 border-b border-pine/50">
                <span className="text-mist uppercase">AC Continuous Output</span>
                <span className="text-brass">6,000 Watts (Parallel)</span>
              </div>
              <div className="flex justify-between py-2 border-b border-pine/50">
                <span className="text-mist uppercase">Traction Bank Chemistry</span>
                <span className="text-brass">LiFePO4 (Lithium Iron Phosphate)</span>
              </div>
              <div className="flex justify-between py-2 border-b border-pine/50">
                <span className="text-mist uppercase">Alternator Charging Current</span>
                <span className="text-brass">Up to 120 Amps (Wakespeed Regulated)</span>
              </div>
              <div className="flex justify-between py-2 border-b border-pine/50">
                <span className="text-mist uppercase">System DC Voltage</span>
                <span className="text-brass">12V Standard / 24V Premium Bus</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-mist uppercase">Circuit Control Safety</span>
                <span className="text-brass">Automotive Reset Breakers + Recessed Fuses</span>
              </div>
            </div>
          </div>

          {/* Table 2: Insulation & HVAC Specs */}
          <div className="bg-pine/10 border border-sage/20 p-8 plywood-edge">
            <h3 className="font-display text-2xl text-chalk mb-6 border-b border-pine pb-4">
              HVAC & Structural Insulation
            </h3>
            <div className="flex flex-col gap-4 font-technical text-xs">
              <div className="flex justify-between py-2 border-b border-pine/50">
                <span className="text-mist uppercase">Primary Insulation Factor</span>
                <span className="text-brass">R-Value 6.8 (Hydrophobic Wool)</span>
              </div>
              <div className="flex justify-between py-2 border-b border-pine/50">
                <span className="text-mist uppercase">Sound Dampening Wrap</span>
                <span className="text-brass">3M Thinsulate SM600 (Acoustic Floor/Roof)</span>
              </div>
              <div className="flex justify-between py-2 border-b border-pine/50">
                <span className="text-mist uppercase">Hydronic Blower Output</span>
                <span className="text-brass">9.1 kW Thermal Duty Max</span>
              </div>
              <div className="flex justify-between py-2 border-b border-pine/50">
                <span className="text-mist uppercase">Diesel Auxiliary Feed</span>
                <span className="text-brass">Direct-drawn chassis fuel tap</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-mist uppercase">Ventilation Fan System</span>
                <span className="text-brass">MaxxAir Dome fan (recessed exhaust)</span>
              </div>
            </div>
          </div>

        </div>

        {/* Dynamic CTA Banner */}
        <div className="mt-24 bg-[#0e1611] border border-[rgba(196,154,60,0.2)] p-12 text-center plywood-edge">
          <span className="font-technical text-xs text-brass tracking-[0.2em] uppercase block mb-3">
            SEEKING CUSTOM INTEGRATIONS?
          </span>
          <h3 className="font-display text-3xl text-chalk mb-4">
            Bespoke System Architecture
          </h3>
          <p className="font-sans text-[14px] text-parchment font-light max-w-xl mx-auto mb-8 leading-relaxed">
            Need high-capacity off-grid heating, military-grade Starlink masts, or custom Delta steel recovery chassis armor? Our engineering workshop details bespoke systems configurations.
          </p>
          <Link
            href="/configure"
            className="px-8 py-4 bg-brass text-obsidian font-sans text-xs font-semibold uppercase tracking-[0.15em] transition-all hover:bg-chalk clickable"
          >
            START DESIGN WIZARD
          </Link>
        </div>

      </div>
    </div>
  );
}
