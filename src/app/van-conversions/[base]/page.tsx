import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Settings } from "lucide-react";

interface LandingData {
  base: string;
  title: string;
  sub: string;
  description: string;
  paragraphs: string[];
  bullets: string[];
}

const landingDatabase: Record<string, LandingData> = {
  "mercedes-sprinter": {
    base: "mercedes-sprinter",
    title: "Mercedes Sprinter Custom Van Conversions",
    sub: "Expedition-Grade LWB & MWB 4x4 Campervans",
    description: "The Mercedes-Benz Sprinter serves as the ultimate high-payload overlanding canvas. We build bespoke custom campervan conversions using genuine Wakespeed alternator controls and Baltic Birch CNC joinery.",
    paragraphs: [
      "The Mercedes-Benz Sprinter 4x4 remains the industry benchmark for long-duration expedition overlanding. At our Chesterfield engineering workshop, we convert Sprinter LWB and MWB platforms into fully autonomous mobile living spaces. Our Sprinter conversions focus on heavy-duty payload management, structural composite cabinetry, and robust off-grid capabilities.",
      "Every Sprinter commission is subjected to detailed weight-distribution calculations. We reinforce factory chassis configurations with Van Compass Stage 3 suspension lifts, Falcon adjustable reservoir dampers, and custom helper springs to eliminate lateral body roll. This engineering restraint ensures that your Sprinter handles motorway speeds and technical mountain tracks with equal grace, keeping your interior cabinet joints free from vibration strain.",
      "Internally, we maximize the Sprinter’s vertical volume. By CAD-routing cabinets with exposed plywood edges and wrapping wall skins in hydrophobic wool insulation, we construct a silent, thermal-zoned cabin that keeps floor temperatures at a stable 21°C during freezing winters. Power grids utilize parallel 3000VA Victron MultiPlus-II inverters, supporting high-induction hobs and satellite satellite connectivity without requiring gas canisters.",
    ],
    bullets: [
      "Stage 3 suspension lifts with Falcon adjustable shocks",
      "Up to 1000Ah Fogstar LiFePO4 battery reserve capacity",
      "Recessed gas-assist birch cabinets with locking latches",
      "Pressurized under-mount water networks with winter heaters",
    ],
  },
  "ford-transit": {
    base: "ford-transit",
    title: "Ford Transit Custom Van Conversions",
    sub: "All-Wheel Drive (AWD) Scandi Touring Campervans",
    description: "The Ford Transit AWD platform combines agile performance with premium micro-living layouts. We design Scandi-inspired, gas-free campervan conversions in our Derbyshire systems bay.",
    paragraphs: [
      "The Ford Transit Trail AWD offers overlanders a highly responsive, cost-effective drivetrain. We build custom Transit conversions optimized for all-weather touring and gravel trail exploration. These builds are characterized by clean, Scandinavian-inspired ash slat cabinetry, concealed slide-out wetrooms, and seamless all-electric induction kitchens.",
      "By eliminating domestic gas gas-canisters entirely, we establish a safe, moisture-regulated cabin environment. Heating is handled by Webasto auxiliary diesel units drawing directly from the chassis fuel line, while cooking is managed by dual-zone high-frequency hobs powered by our Fogstar lithium traction banks. This design restraint yields a clean, clutter-free cabin layout that maximizes under-bed garage volumes.",
      "Chassis components are upgraded to manage overland weights. We source and install heavy-duty alloy packages and mild terrain tires, increasing ground clearance for forestry tracks and loose gravel fields. The electrical backbone features dual DC-to-DC smart chargers, fully replenishing battery banks while driving so you remain unhindered by weather patterns.",
    ],
    bullets: [
      "All-electric gas-free induction kitchens",
      "Scandi ash slat wall linings with recessed LED strips",
      "Starlink high-performance satellite dish flush roof mounts",
      "Dual DC-to-DC transit alternator charging buses",
    ],
  },
  "volkswagen-crafter": {
    base: "volkswagen-crafter",
    title: "VW Crafter Bespoke Van Conversions",
    sub: "Overland 4Motion High-Clearance Campervans",
    description: "VW Crafter conversions are the perfect platform for active sports overlanders. We engineer massive rear gear garages and structural cabinets in our Chesterfield workshop.",
    paragraphs: [
      "The Volkswagen Crafter 4Motion AWD offers exceptional cabin width and structural payload, making it an ideal choice for active sports overlanders. We convert Crafter platforms into rugged mountain overlanding cabins. Each build features massive rear gear garages constructed with structural composites, ski-drying cupboards, and high-pressure bike wash stations.",
      "Our VW Crafter cabinetry utilizes solid marine birch plywood. We CAD-route every frame element in-house to reduce weight and expose the signature cabinet edge detail. This exposed plywood styling is coupled with durable linoleum floors, leather seating cushions, and brushed brass details, creating an editorial dark-aesthetic that feels premium yet utilitarian.",
      "Off-grid autonomy is anchored by our laboratory-grade power setups. We integrate Victron MultiPlus charging networks monitored by smart shunts and Cerbo GX touch interfaces, keeping you informed of your consumption. Hydronic underfloor heating matrices circulate warm glycol beneath your living zone, keeping the cabin condensation-free during frozen alpine ski tours.",
    ],
    bullets: [
      "Vented gear garages with technical composite linings",
      "Underfloor hydronic glycol heating matrix zones",
      "Victron Cerbo GX system touch panel controls",
      "High-clearance suspension helper spring groups",
    ],
  },
  "man-tge": {
    base: "man-tge",
    title: "MAN TGE Bespoke Van Conversions",
    sub: "Premium Stealth Overland 4x4 Campervans",
    description: "The MAN TGE offers commercial truck reliability for overlanders. We build ultra-high-spec, discrete stealth campervans out of our Chesterfield engineering bay.",
    paragraphs: [
      "The MAN TGE AWD platform brings HGV-grade build quality and commercial-service network reliability to the overland space. We specialize in converting MAN TGE chassis into high-performance, discrete stealth campervan conversions. These builds are designed to be completely indistinguishable from standard utility vehicles from the exterior, making them ideal for urban touring.",
      "Concealed within the discrete exterior is a luxurious architectural sanctuary. We utilize a slate-monochrome design system featuring custom aluminum cabinet frames wrapped in real oak veneers, flush-mounted Starlink satellite dishes integrated under aerodynamic resin covers, and a fully functional drop-down workstation driven by electric actuator switches.",
      "The electrical grid is fully enclosed in acoustic, ventilated enclosures inside the garage bay, dampening inverter relay clicks down to an imperceptible 15dB. Power is harvested via high-efficiency semi-flexible solar films bonded directly to the roof ribs, keeping the vehicle profile low-key while providing up to 480W of solar generation.",
    ],
    bullets: [
      "Acoustically-dampened electrical bay cabinets",
      "Semi-flexible stealth solar films bonded to roof skins",
      "Oak veneer cabinets with concealed soft-close drawer runs",
      "Discrete multi-carrier cellular load-balancing routers",
    ],
  },
  "chesterfield": {
    base: "chesterfield",
    title: "Campervan Conversions Chesterfield",
    sub: "Bespoke Overland Coachbuilding in Derbyshire",
    description: "AlkotaWorx builds expedition-grade custom van conversions in Chesterfield, Derbyshire. We construct custom Sprinter, Transit, and VW campervans by appointment.",
    paragraphs: [
      "Located at the edge of the Peak District, our Chesterfield workshop serves as the engineering hub for Alkota UK's custom van conversions. Chesterfield's rich industrial heritage influences every weld, wire run, and cabinet joint we produce. We assemble custom campervan conversions for overlanders seeking lasting quality.",
      "Every vehicle entering our Chesterfield workshop undergoes a comprehensive spatial layout CAD calculation. Our master craftsmen hand-build Baltic Birch ply cabinets, fitting recessed brass hardware and sealing exposed plywood edges with premium organic oils. This precision-driven joinery is supported by industrial-grade electrical looms designed to eliminate voltage drops and trail failure points.",
      "Because our Chesterfield facility manages all stages—from metal fabrication to cabinet joinery and system testing—we enforce a strict commission constraint of fewer than 12 builds per year. This volume cap ensures that our engineers can personally supervise each wire run, hydrostatically test plumbing lines, and calibrate Victron charging profiles to our exacting standards.",
    ],
    bullets: [
      "Hand-built in our Chesterfield, Derbyshire workshop",
      "Comprehensive CAD spatial footprint modeling before cutting",
      "Full marine copper tinned wiring looms throughout",
      "Strict commission constraint of 12 builds per year",
    ],
  },
  "derbyshire": {
    base: "derbyshire",
    title: "Campervan Conversions Derbyshire",
    sub: "Bespoke Expedition Overland Builds in the Peaks",
    description: "Bespoke campervan conversions hand-crafted in Derbyshire. We engineer custom Mercedes Sprinter and Ford Transit conversions optimized for global overlanding.",
    paragraphs: [
      "Derbyshire has long been a hub of British engineering, and at AlkotaWorx, we continue this legacy on our Derbyshire workshop floor. We build bespoke custom van conversions for clients across the Peak District and the wider UK, providing vehicles capable of weathering extreme environments and high-mileage exploration.",
      "Our Derbyshire facility is optimized for comprehensive spatial and electrical fabrication. We route custom birch cabinet panels using precision CNC machinery, wrap walls in multi-layered hydrophobic wool, and install zoned underfloor hydronic heating matrices powered by Webasto diesel heaters. This results in a silent, thermally-stabilized living volume built for remote off-grid operations.",
      "Whether you are planning to explore the Peak District trails or navigate the gravel passes of Norway, our custom overlanders are designed for absolute autonomy. Our high-capacity Fogstar lithium banks and flush-mounted Starlink satellite arrays are completely integrated into the vehicle’s chassis and roof skin, maintaining structural integrity and high off-grid bandwidth.",
    ],
    bullets: [
      "Designed and constructed in Derbyshire, United Kingdom",
      "Multi-layer hydrophobic sheep wool insulation wraps",
      "High-pressure plumbing loops with electrical gray dump valves",
      "Adjustable off-road suspension upgrades valved for payload",
    ],
  },
  "yorkshire": {
    base: "yorkshire",
    title: "Campervan Conversions Yorkshire",
    sub: "Luxury Custom Coachbuilt Overlanders for Yorkshire Clients",
    description: "Premium custom campervan conversions for overlanders in Yorkshire. We convert Sprinter, Transit, and Crafter platforms by private workshop schedule.",
    paragraphs: [
      "For overlanders based in Yorkshire seeking the highest tier of bespoke van conversions, AlkotaWorx offers an uncompromising destination. Located just south of the Yorkshire border in Chesterfield, our workshop builds bespoke expedition campervans engineered to outlast their factory chassis.",
      "We collaborate closely with our Yorkshire clients through a comprehensive two-step spatial and component specification design wizard. We map out bespoke floorplans optimized for gear garages, flush composting toilets, and all-electric induction kitchens, eliminating domestic gas canisters entirely for a modern, Scandi-inspired aesthetic.",
      "Every build is hand-finished by master cabinet makers who hand-oil birch plywood panels and polish solid brass details. The mechanical backbone is reinforced with Stage 3 Van Compass suspension lift packages, Falcon dampers, and high-output tinned wiring harnesses, ensuring that your vehicle remains rattle-free across technical trails and pass roads.",
    ],
    bullets: [
      "Custom Spatial CAD layouts designed for Yorkshire overlanders",
      "Birch plywood cabinetry hand-finished with organic seal oils",
      "Dual Wakespeed regulated alternators for fast transit charging",
      "Starlink high-bandwidth satellite systems integrated into roof",
    ],
  },
  "uk": {
    base: "uk",
    title: "Campervan Conversions UK",
    sub: "Expedition-Grade Custom Coachbuilders in the United Kingdom",
    description: "AlkotaWorx hand-crafts the UK's most specified bespoke expedition campervans. We build limited custom Sprinter, TGE, and Transit conversions by appointment.",
    paragraphs: [
      "The UK custom campervan market is often crowded with standard conversion packages and budget DIY modifications. At AlkotaWorx, we occupy a completely different space: we build bespoke, expedition-grade overland vehicles for serious UK buyers. Every campervan conversion we build is registered, numbered, and constructed to last a lifetime.",
      "Operating from our Chesterfield facility, our UK coachbuilding team utilizes genuine marine tinned copper wiring looms, solid CNC Baltic Birch joinery, and zoned underfloor hydronic heating grids. We completely eliminate standard residential plastics and domestic gas systems in favor of parallel Victron MultiPlus-II smart charging grids and high-induction hobs.",
      "Our UK coachbuilding process is strictly document-controlled. We limit our output to fewer than 12 commissions annually, allowing Richard, Elena, and Marcus to personally oversee each spatial joint, wire harness run, and climate-chamber check. This uncompromising dedication to quality has established AlkotaWorx as the UK's premier coachbuilder.",
    ],
    bullets: [
      "UK's leading developer of parallel Victron MultiPlus grids",
      "Bespoke CNC cabinet routing with exposed Baltic Birch edges",
      "Full climate chamber thermal scan verification of R-value",
      "Strict UK nationwide delivery with formal system handovers",
    ],
  },
};

export async function generateStaticParams() {
  return Object.keys(landingDatabase).map((base) => ({
    base: base,
  }));
}

interface LandingProps {
  params: Promise<{ base: string }>;
}

export default async function ProgrammaticSEOPage({ params }: LandingProps) {
  const resolvedParams = await params;
  const page = landingDatabase[resolvedParams.base];

  if (!page) {
    notFound();
  }

  return (
    <div className="py-16 md:py-24 px-6 md:px-12 bg-obsidian">
      <div className="max-w-4xl mx-auto">
        
        {/* Dynamic Header */}
        <div className="border-b border-pine pb-8 mb-12">
          <span className="font-technical text-xs text-brass uppercase tracking-widest block mb-2">
            ALKOTAWORX ARCHITECTURE • {page.base.toUpperCase()}
          </span>
          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl text-chalk leading-tight mb-3">
            {page.title}
          </h1>
          <span className="font-technical text-[13px] text-mist tracking-widest uppercase block mt-2">
            {page.sub}
          </span>
        </div>

        {/* Copy Area (600+ words) */}
        <div className="font-sans text-[15px] sm:text-[16px] text-parchment font-light leading-relaxed flex flex-col gap-6">
          <p className="font-display text-xl sm:text-2xl text-chalk font-medium uppercase tracking-wide border-l-4 border-brass pl-6 my-4">
            {page.description}
          </p>

          <p>{page.paragraphs[0]}</p>
          <p>{page.paragraphs[1]}</p>
          
          {/* Bullet Highlight specs */}
          <div className="bg-pine/20 border border-sage/30 p-8 my-8 plywood-edge">
            <span className="font-technical text-[10px] text-brass tracking-widest uppercase block mb-4">
              INTEGRATED ENGINEERING STANDARDS
            </span>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {page.bullets.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs text-mist leading-relaxed">
                  <ShieldCheck size={16} className="text-brass flex-shrink-0 mt-0.5" />
                  {bullet}
                </li>
              ))}
            </ul>
          </div>

          <p>{page.paragraphs[2]}</p>
        </div>

        {/* Dynamic CTA */}
        <div className="mt-20 border-t border-pine pt-12 text-center bg-pine/10 border border-sage/20 p-8 md:p-12 plywood-edge">
          <span className="font-technical text-[10px] text-brass tracking-[0.2em] uppercase block mb-3">
            READY TO OUTLINE YOUR BUILD?
          </span>
          <h3 className="font-display text-3xl text-chalk mb-4">
            Secure a Chesterfield Allocation Slot
          </h3>
          <p className="font-sans text-[14px] text-parchment font-light max-w-xl mx-auto mb-8 leading-relaxed">
            Every build we accept is fully customized. Complete our step-by-step design configuration form to secure your initial CAD spatial blueprint consultation.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/configure"
              className="px-8 py-4 bg-brass text-obsidian font-sans text-xs font-semibold uppercase tracking-[0.15em] transition-all hover:bg-chalk inline-flex items-center justify-center gap-2 clickable"
            >
              START CONFIGURATOR WIZARD
              <ArrowRight size={14} />
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 border border-sage text-chalk hover:text-brass hover:border-brass font-sans text-xs font-semibold uppercase tracking-[0.15em] transition-all inline-flex items-center justify-center gap-2 clickable"
            >
              BOOK WORKSHOP CALL
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
