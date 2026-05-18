import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Zap, Check } from "lucide-react";
import StatBar from "@/components/ui/StatBar";
import SystemAccordion from "@/components/ui/SystemAccordion";
import QuoteBlock from "@/components/ui/QuoteBlock";

interface BuildData {
  slug: string;
  name: string;
  category: string;
  heroImage: string;
  baseVehicle: string;
  price: string;
  introduction: string;
  stats: { label: string; value: string }[];
  cabinetryText: string;
  cabinetryImage: string;
  powerText: string;
  powerImage: string;
  ownerQuote: string;
  ownerName: string;
  ownerRole: string;
  specs: {
    title: string;
    items: { label: string; value: string }[];
  }[];
  prevSlug: string;
  nextSlug: string;
}

const buildsDatabase: Record<string, BuildData> = {
  "land-nomad": {
    slug: "land-nomad",
    name: "The Land Nomad",
    category: "Expedition",
    heroImage: "https://images.unsplash.com/photo-1527786477400-66738aed962e?auto=format&fit=crop&q=80&w=1200",
    baseVehicle: "Mercedes Sprinter 4x4 LWB 170",
    price: "£142,000",
    introduction: "Designed as an autonomous scientific overlanding platform, The Land Nomad was constructed for long-duration operations in sub-zero Arctic environments, carrying full climate zoning and industrial power generation.",
    stats: [
      { label: "LITHIUM BANK", value: "1,000Ah" },
      { label: "SOLAR ARRAY", value: "640W Flush" },
      { label: "FRESH WATER", value: "140L Internal" },
      { label: "GVM UPGRADE", value: "4.1 Ton" },
    ],
    cabinetryText: "Cabinetry was constructed from solid marine birch plywood, exposing the CNC plywood edges to match the organic architectural design system. Overhead lockers utilize gas-assist dampeners and recessed brass positive-locking push latches.",
    cabinetryImage: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800",
    powerText: "The primary electrical backbone is managed by dual Victron MultiPlus-II 3000VA smart inverters in parallel configuration, supplying 6kW of continuous 230V power. Charging inputs integrate standard secondary alternators delivering 120A in transit.",
    powerImage: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800",
    ownerQuote: "The Land Nomad has exceeded every expectation. We lived completely off-grid in Northern Norway through -18°C temperatures for three weeks. The hydronic system kept the floor at a solid 21°C.",
    ownerName: "Dr. Marcus Vance",
    ownerRole: "Expedition Client • Sprinter 4x4",
    specs: [
      {
        title: "Electrical Configuration",
        items: [
          { label: "BATTERY CELLS", value: "5x Fogstar Drift 200Ah LiFePO4" },
          { label: "INVERTER/CHARGER", value: "Victron MultiPlus-II 12/3000/120-50" },
          { label: "MONITORING SYSTEM", value: "Victron Cerbo GX + 5-Inch Touch Screen" },
          { label: "DC-DC CHARGING", value: "Dual Victron Orion-Tr Smart 12/12-30 (60A)" },
        ],
      },
      {
        title: "HVAC & Thermal Zoning",
        items: [
          { label: "PRIMARY HEATER", value: "Webasto Thermo Top Pro 90 Hydronic" },
          { label: "BLOWER SYSTEM", value: "Dual matrix fan blowers (living/garage)" },
          { label: "INSULATION WRAP", value: "Hydrophobic sheep wool + closed cell foil wrap" },
          { label: "ZONED FLOORS", value: "Hydronic hot water loop under solid linoleum" },
        ],
      },
    ],
    prevSlug: "cotswold-minimalist",
    nextSlug: "stealth-voyager",
  },
  "stealth-voyager": {
    slug: "stealth-voyager",
    name: "Stealth Voyager",
    category: "Stealth",
    heroImage: "https://images.unsplash.com/photo-1546955870-9fc7f1f14def?auto=format&fit=crop&q=80&w=1200",
    baseVehicle: "MAN TGE 3.180 4x4 MWB",
    price: "£118,000",
    introduction: "Built to be completely indistinguishable from a standard utility vehicle, the Stealth Voyager conceals a rich oak interior, active commercial lithium cells, and a fully functional micro-office.",
    stats: [
      { label: "LITHIUM BANK", value: "600Ah" },
      { label: "SOLAR ARRAY", value: "320W Stealth" },
      { label: "FRESH WATER", value: "95L Internal" },
      { label: "PAYLOAD WEIGHT", value: "3.2 Ton" },
    ],
    cabinetryText: "Designed with a monochrome slate palette, this commission utilizes lightweight aluminum framing skins wrapped in real oak veneers. A custom electric actuators drop-down desk converts the living area into a high-speed workstation.",
    cabinetryImage: "https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&q=80&w=800",
    powerText: "An ultra-low profile Starlink high-performance receiver is flush-mounted into the roof skin, integrated under custom resin fairings. Systems utilize 4G cellular load-balancing routers for uninterrupted remote connections.",
    powerImage: "https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&q=80&w=800",
    ownerQuote: "We park directly in city centers and nobody gives us a second look. Inside, we have fiber-like connection speeds and enough power to run the air conditioning for 8 hours without solar input.",
    ownerName: "Arthur Pendelton",
    ownerRole: "Stealth Commission Owner • MAN TGE 4x4",
    specs: [
      {
        title: "Electrical & Connectivity",
        items: [
          { label: "LITHIUM CELLS", value: "3x Fogstar 200Ah LiFePO4" },
          { label: "ROOF DISH", value: "Starlink Flat High-Performance Flush Mounted" },
          { label: "ROUTER SWITCH", value: "Peplink MAX BR1 Pro 5G Load Balancer" },
          { label: "SOLAR PANEL", value: "320W custom thin-film semi-flexible arrays" },
        ],
      },
    ],
    prevSlug: "land-nomad",
    nextSlug: "peak-edition",
  },
  "peak-edition": {
    slug: "peak-edition",
    name: "The Peak Edition",
    category: "Overland",
    heroImage: "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&q=80&w=1200",
    baseVehicle: "VW Crafter Trendline AWD LWB",
    price: "£126,000",
    introduction: "Designed specifically for mountain sports and heavy offroad terrain, The Peak Edition incorporates active suspension lifts, massive rear gear garages, and specialized drying cupboards.",
    stats: [
      { label: "LITHIUM BANK", value: "800Ah" },
      { label: "SOLAR ARRAY", value: "480W Flush" },
      { label: "FRESH WATER", value: "115L Heated" },
      { label: "GROUND HEIGHT", value: "2.5-Inch Lift" },
    ],
    cabinetryText: "A massive mechanical garage sits beneath the rear bed platform, lined with high-wear composite checker plates and fitted with high-pressure gear wash points and sliding technical drawers.",
    cabinetryImage: "https://images.unsplash.com/photo-1585255318167-759d533604f5?auto=format&fit=crop&q=80&w=800",
    powerText: "Chassis capabilities are reinforced with a Stage 3 Van Compass suspension lift, Falcon adjustable piggyback dampers, and heavy-duty front winch steel bumpers with integrated recovery hooks.",
    powerImage: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=800",
    ownerQuote: "The suspension completely transformed the vehicle. It glides over rutted tracks in the Peaks and handles muddy, rocky alpine climbs with zero slip or dashboard vibration.",
    ownerName: "Helen & Stuart Kemp",
    ownerRole: "Overland Owners • Crafter AWD",
    specs: [
      {
        title: "Offroad & Suspension",
        items: [
          { label: "SUSPENSION PACK", value: "Van Compass Stage 3 System" },
          { label: "DAMPER GROUP", value: "Falcon 3.3 Fast Adjust Reservoir Shocks" },
          { label: "WHEEL & TYRE", value: "17-Inch Black Rhino Alloys + BFGoodrich KO2" },
          { label: "CHASSIS ARMOUR", value: "Delta 4mm engine, transmission, diff skid plates" },
        ],
      },
    ],
    prevSlug: "stealth-voyager",
    nextSlug: "overland-tourer",
  },
  "overland-tourer": {
    slug: "overland-tourer",
    name: "Overland Tourer",
    category: "Luxury Touring",
    heroImage: "https://images.unsplash.com/photo-1496302662116-35cc4f36df92?auto=format&fit=crop&q=80&w=1200",
    baseVehicle: "Ford Transit Trail AWD MWB",
    price: "£112,000",
    introduction: "Focusing on premium refinement and micro-living comfort, the Overland Tourer features architectural light wood interior cladding, premium induction cooking, and a concealed flush wetroom.",
    stats: [
      { label: "LITHIUM BANK", value: "460Ah" },
      { label: "SOLAR ARRAY", value: "320W Flush" },
      { label: "FRESH WATER", value: "85L Internal" },
      { label: "PAYLOAD WEIGHT", value: "3.1 Ton" },
    ],
    cabinetryText: "The layout highlights clean, Scandinavian-inspired ash slat details, custom integrated LED ambient zoning, and premium Corian worktop surfaces with seamless under-mount composite sinks.",
    cabinetryImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
    powerText: "All-electric cooking utilizes a dual-zone high-frequency induction hob, eliminating the need for gas canisters entirely. Space heating is handled by a Webasto Air Top 2000 diesel system.",
    powerImage: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800",
    ownerQuote: "We wanted a mobile hotel suite, and AlkotaWorx delivered exactly that. The indirect lighting schemes and the hidden shower cabinet make living in the van feel incredibly premium.",
    ownerName: "Sarah & David Finch",
    ownerRole: "Touring Commission • Transit AWD",
    specs: [
      {
        title: "Kitchen & Interior Amenities",
        items: [
          { label: "INDUCTION HOB", value: "Thetford Topline 902 Dual Zone Induction" },
          { label: "FRIDGE/FREEZER", value: "Dometic CoolMatic CRX 80 (78L Capacity)" },
          { label: "COUNTERTOPS", value: "Seamless Corian Solid Surface with ash edges" },
          { label: "WETROOM UNIT", value: "Concealed slide-out design with Ogo composting head" },
        ],
      },
    ],
    prevSlug: "peak-edition",
    nextSlug: "alpine-horizon",
  },
  "alpine-horizon": {
    slug: "alpine-horizon",
    name: "Alpine Horizon",
    category: "Expedition",
    heroImage: "https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&q=80&w=1200",
    baseVehicle: "Mercedes Sprinter 4x4 MWB 190",
    price: "£134,000",
    introduction: "Optimized for technical ski touring access, Alpine Horizon features heated ski drying lockers, custom roof racks with Lazer Lamps spot arrays, and heavy-duty auxiliary alternators.",
    stats: [
      { label: "LITHIUM BANK", value: "800Ah" },
      { label: "SOLAR ARRAY", value: "480W Flush" },
      { label: "FRESH WATER", value: "115L Heated" },
      { label: "GVM UPGRADE", value: "3.8 Ton" },
    ],
    cabinetryText: "Features a dedicated rear drying locker constructed with high-wear composites, integrated into the Webasto hydronic loop with blowers to quickly dry boots and technical outerwear.",
    cabinetryImage: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&q=80&w=800",
    powerText: "Primary lights utilize high-output aerodynamic roof-mount Lazer triple-R spot arrays linked directly to high beams, providing high-output illumination over 800m of unlit pass roads.",
    powerImage: "https://images.unsplash.com/photo-1506015391300-4802dc74de2e?auto=format&fit=crop&q=80&w=800",
    ownerQuote: "The drying locker completely changed our winter ski tours. Stepping into warm, dry boots every morning in the middle of a blizzard is pure luxury.",
    ownerName: "Jonny & Clare Bell",
    ownerRole: "Expedition Owners • Sprinter MWB 4x4",
    specs: [
      {
        title: "Alpine Specification",
        items: [
          { label: "HEATED LOCKER", value: "Custom vented ski & boot drying cupboard" },
          { label: "POWER GENERATION", value: "Secondary Wakespeed 100A smart alternator" },
          { label: "LIGHTING ARRAY", value: "Lazer Lamps Triple-R 24 Elite LED spot" },
        ],
      },
    ],
    prevSlug: "overland-tourer",
    nextSlug: "cotswold-minimalist",
  },
  "cotswold-minimalist": {
    slug: "cotswold-minimalist",
    name: "Cotswold Dweller",
    category: "Stealth",
    heroImage: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&q=80&w=1200",
    baseVehicle: "MAN TGE 3.140 FWD LWB",
    price: "£96,000",
    introduction: "A pure exercise in architectural minimalism, the Cotswold Dweller incorporates clean birch plywood cabinetry, raw linen upholstery, and a completely concealed electrical cabinet.",
    stats: [
      { label: "LITHIUM BANK", value: "400Ah" },
      { label: "SOLAR ARRAY", value: "320W Flush" },
      { label: "FRESH WATER", value: "85L Internal" },
      { label: "PAYLOAD WEIGHT", value: "2.8 Ton" },
    ],
    cabinetryText: "Constructed with CNC joinery featuring completely hidden hinges. Handles are eliminated in favor of clean touch-to-open latch mechanisms, maintaining flush panels.",
    cabinetryImage: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800",
    powerText: "The electrical system is fully enclosed in a ventilated, acoustically-lined garage cabinet, dampening inverter relay clicks down to an imperceptible 15dB.",
    powerImage: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&q=80&w=800",
    ownerQuote: "It feels like a luxury architectural cabin on wheels. The design restraint is incredible, and the acoustic lining makes it feel completely silent inside.",
    ownerName: "Robert & Emma Vance",
    ownerRole: "Stealth Clients • MAN TGE FWD",
    specs: [
      {
        title: "Acoustic & Minimalist Specs",
        items: [
          { label: "JOINERY STYLE", value: "Concealed finger-pull Baltic Birch" },
          { label: "ACOUSTIC LINING", value: "3M Thinsulate SM600 acoustic wall wrap" },
          { label: "WATER DRAINAGE", value: "Electric dump valve with dashboard toggle" },
        ],
      },
    ],
    prevSlug: "alpine-horizon",
    nextSlug: "land-nomad",
  },
};

export async function generateStaticParams() {
  return Object.keys(buildsDatabase).map((slug) => ({
    slug: slug,
  }));
}

interface CaseStudyProps {
  params: Promise<{ slug: string }>;
}

export default async function CaseStudyPage({ params }: CaseStudyProps) {
  const resolvedParams = await params;
  const build = buildsDatabase[resolvedParams.slug];

  if (!build) {
    notFound();
  }

  const prevBuild = buildsDatabase[build.prevSlug];
  const nextBuild = buildsDatabase[build.nextSlug];

  return (
    <div className="bg-obsidian">
      
      {/* 1. HERO HEADER (80vh) */}
      <section className="relative w-full h-[70vh] md:h-[80vh] flex items-end bg-[#0e1611] overflow-hidden">
        <div className="absolute inset-0 w-full h-full bg-gradient-to-t from-obsidian via-transparent to-transparent z-10 opacity-90" />
        <div className="absolute inset-0 w-full h-full z-0">
          <Image
            src={build.heroImage}
            alt={build.name}
            fill
            className="object-cover object-center"
            priority
          />
        </div>

        {/* Back Button and Header Title */}
        <div className="relative z-20 max-w-7xl mx-auto w-full px-6 md:px-12 pb-16 flex flex-col gap-4">
          <Link
            href="/builds"
            className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-widest text-brass hover:text-chalk transition-colors group clickable w-fit"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            BACK TO BUILDS
          </Link>
          <span className="font-technical text-xs text-brass uppercase tracking-widest block font-medium">
            COMMISSIONED MODEL • {build.category}
          </span>
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl text-chalk leading-none font-normal">
            {build.name}
          </h1>
        </div>
      </section>

      {/* 2. TECHNICAL STATS ROW */}
      <section className="py-8 px-6 md:px-12 bg-obsidian">
        <div className="max-w-7xl mx-auto">
          <StatBar stats={build.stats} />
        </div>
      </section>

      {/* 3. INTRODUCTION */}
      <section className="py-16 md:py-24 px-6 md:px-12 bg-obsidian">
        <div className="max-w-4xl mx-auto text-center">
          <span className="font-technical text-[10px] text-mist tracking-widest uppercase block mb-4">
            COMMISSION OVERVIEW
          </span>
          <p className="font-display text-2xl md:text-3xl lg:text-4xl text-parchment font-medium uppercase tracking-wider leading-relaxed">
            &ldquo;{build.introduction}&rdquo;
          </p>
          <div className="mt-8 flex justify-center items-center gap-4">
            <span className="font-technical text-xs text-brass">{build.baseVehicle}</span>
            <span className="text-sage">•</span>
            <span className="font-technical text-xs text-chalk">{build.price}</span>
          </div>
        </div>
      </section>

      {/* 4. ALTERNATING LAYOUTS */}
      <section className="py-12 px-6 md:px-12 bg-obsidian">
        <div className="max-w-7xl mx-auto flex flex-col gap-24 md:gap-32">
          
          {/* Row 1: Cabinetry & Space */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 flex flex-col gap-6">
              <span className="font-technical text-xs text-brass tracking-widest uppercase">
                CABINETRY & SPATIAL LAYOUT
              </span>
              <h2 className="font-display text-3xl md:text-4xl text-chalk">
                 Baltic Birch Cabinetry
              </h2>
              <p className="font-sans text-[15px] text-parchment font-light leading-relaxed">
                {build.cabinetryText}
              </p>
              <ul className="space-y-2 mt-2">
                <li className="font-sans text-xs text-mist flex items-center gap-2">
                  <Check size={14} className="text-brass" /> CNC cut custom drawer inserts
                </li>
                <li className="font-sans text-xs text-mist flex items-center gap-2">
                  <Check size={14} className="text-brass" /> Exposed plywood edges with oil seal
                </li>
              </ul>
            </div>
            <div className="lg:col-span-7 relative h-[450px] overflow-hidden plywood-edge">
              <Image
                src={build.cabinetryImage}
                alt="Cabinet details Baltic Birch CNC joinery"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Row 2: Electrical & Tech */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center lg:flex-row-reverse">
            <div className="lg:col-span-7 lg:order-2 relative h-[450px] overflow-hidden plywood-edge">
              <Image
                src={build.powerImage}
                alt="Electrical harness runs and wiring loom"
                fill
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-5 lg:order-1 flex flex-col gap-6">
              <span className="font-technical text-xs text-brass tracking-widest uppercase">
                ELECTRICAL SYSTEM ENGINEERING
              </span>
              <h2 className="font-display text-3xl md:text-4xl text-chalk">
                Victron Energy Backbone
              </h2>
              <p className="font-sans text-[15px] text-parchment font-light leading-relaxed">
                {build.powerText}
              </p>
              <ul className="space-y-2 mt-2">
                <li className="font-sans text-xs text-mist flex items-center gap-2">
                  <Check size={14} className="text-brass" /> Continuous 230V commercial outputs
                </li>
                <li className="font-sans text-xs text-mist flex items-center gap-2">
                  <Check size={14} className="text-brass" /> Cerbo GX dashboard monitoring integration
                </li>
              </ul>
            </div>
          </div>

        </div>
      </section>

      {/* 5. TECHNICAL SPECIFICATION ACCORDIONS */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-pine/10 border-t border-b border-pine">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <span className="font-technical text-xs text-brass tracking-widest uppercase block mb-2">
              TECHNICAL METRICS
            </span>
            <h2 className="font-display text-3xl md:text-4xl text-chalk">
              Full System Specifications
            </h2>
          </div>
          
          <div className="flex flex-col gap-2">
            {build.specs.map((specGroup, idx) => (
              <SystemAccordion
                key={specGroup.title}
                title={specGroup.title}
                specs={specGroup.items}
                defaultOpen={idx === 0}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. OWNER TESTIMONIAL QUOTE */}
      <section className="py-16 md:py-24 px-6 bg-obsidian">
        <div className="max-w-7xl mx-auto">
          <QuoteBlock
            quote={build.ownerQuote}
            author={build.ownerName}
            role={build.ownerRole}
          />
        </div>
      </section>

      {/* 7. PREV/NEXT COMMISSION PAGINATION */}
      <section className="border-t border-pine bg-[#0e1611] py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          
          {/* Previous Link */}
          {prevBuild && (
            <Link
              href={`/builds/${prevBuild.slug}`}
              className="flex flex-col items-start gap-2 group text-left clickable"
            >
              <span className="font-technical text-[10px] text-mist tracking-widest uppercase inline-flex items-center gap-1 group-hover:text-brass transition-colors">
                <ArrowLeft size={12} className="group-hover:-translate-x-1 transition-transform" />
                PREVIOUS BUILD
              </span>
              <span className="font-display text-xl sm:text-2xl text-chalk group-hover:text-brass transition-colors">
                {prevBuild.name}
              </span>
            </Link>
          )}

          {/* Next Link */}
          {nextBuild && (
            <Link
              href={`/builds/${nextBuild.slug}`}
              className="flex flex-col items-end gap-2 group text-right ml-auto clickable"
            >
              <span className="font-technical text-[10px] text-mist tracking-widest uppercase inline-flex items-center gap-1 group-hover:text-brass transition-colors">
                NEXT BUILD
                <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </span>
              <span className="font-display text-xl sm:text-2xl text-chalk group-hover:text-brass transition-colors">
                {nextBuild.name}
              </span>
            </Link>
          )}

        </div>
      </section>

    </div>
  );
}
