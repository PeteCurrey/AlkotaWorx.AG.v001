import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Zap, Settings } from "lucide-react";

interface SystemLanding {
  system: string;
  title: string;
  sub: string;
  description: string;
  paragraphs: string[];
  specs: { label: string; value: string }[];
}

const systemsDatabase: Record<string, SystemLanding> = {
  "victron-energy-van-conversion": {
    system: "victron-energy-van-conversion",
    title: "Victron Energy Bespoke Systems",
    sub: "Bespoke Parallel Inverters & Cerbo GX Grids",
    description: "AlkotaWorx is the UK's leading integrator of parallel Victron MultiPlus-II inverter-charger systems, delivering dual-zone laboratory-grade mobile power buses.",
    paragraphs: [
      "Operating off-grid requires a reliable, uncompromised power bus. At AlkotaWorx, we utilize Victron Energy components as the primary electrical backbone of our custom conversions. We engineer dual parallel MultiPlus-II 3000VA systems supplying up to 6kW of continuous 230V AC output to support high-induction cooktops and continuous heating matrices.",
      "Monitoring is handled by the Victron Cerbo GX system. It integrates high-precision smart shunts, tank sender gauges, and temp sensors directly onto a responsive 5-inch touch dashboard in the living cabin. Clients can supervise charging feeds, load values, and remaining runtime hours locally or remotely via satellite cell uplinks.",
      "To replenish capacity while driving, we specify secondary heavy-duty alternators governed by Wakespeed regulators. This charging current delivers up to 120A directly to the traction bank, achieving an 80% recharge cycle within 3 hours. All DC and AC buses utilize copper busbars inside custom fire-safe non-conductive enclosures.",
    ],
    specs: [
      { label: "Nominal Output", value: "6,000 Watts Continuous" },
      { label: "Smart Inverter", value: "Dual MultiPlus-II 12/3000/120-50" },
      { label: "System Monitor", value: "Cerbo GX + 5-Inch Touch Display" },
      { label: "Wiring Harnesses", value: "Tinned copper marine loom runs" },
    ],
  },
  "webasto-diesel-heater-van": {
    system: "webasto-diesel-heater-van",
    title: "Webasto Diesel HVAC Systems",
    sub: "Underfloor Hydronic Glycol Heating Matrices",
    description: "We engineer Webasto auxiliary diesel air and water heaters supplying multi-zone thermostatic glycol loops and warm underfloor comfort.",
    paragraphs: [
      "To survive Arctic overlanding and keep internal structures free from silent condensation rot, a stable, dry HVAC plan is essential. We exclusively install Webasto diesel thermal systems. By tapping the van chassis fuel line directly, we ensure a reliable fuel source without relying on external gas tanks.",
      "Our premium setups circulate warm glycol through a quiet hydronic floor loop and secondary heat-exchanger fan blowers. By routing warm glycol underneath the custom Baltic Birch cabinetry, we maintain a dry, warm cabin environment even through sub-zero blizzards.",
      "The system is regulated by Webasto smart controllers. This integration provides digital temperature monitoring, and high-altitude pressure adjustments, keeping the diesel combustion clean and efficient at alpine altitudes.",
    ],
    specs: [
      { label: "Heating Loop", value: "Glycol hydronic underfloor coil" },
      { label: "Fuel Source", value: "Direct-drawn diesel fuel tap" },
      { label: "Thermal Capacity", value: "Dual zone 9.1 kW duty maximum" },
      { label: "Moisture Control", value: "Vented climate-chamber exhaust" },
    ],
  },
  "fogstar-lithium-battery-van": {
    system: "fogstar-lithium-battery-van",
    title: "Fogstar Drift LiFePO4 Systems",
    sub: "IP67 Certified Expedition Traction Batteries",
    description: "AlkotaWorx conversions utilize Fogstar Drift LiFePO4 cells wrapped in active thermal heating mats for extreme weather overlanding.",
    paragraphs: [
      "Standard AGM or budget lithium batteries drop in efficiency and fail to accept charging currents when temperatures drop below freezing. To guarantee winter overlanding capability, AlkotaWorx specifies Fogstar Drift LiFePO4 traction batteries.",
      "Every battery cell is enclosed in an IP67 waterproof cell container equipped with active thermal heating mats. The smart battery management system (BMS) automatically diverts incoming solar or alternator current to warm the cell wraps to 5°C before allowing the cells to charge.",
      "By utilizing high-grade prismatic cells in parallel layouts, we provide battery banks with capacities up to 1000Ah (12.8kWh). This huge storage capacity allows clients to run induction hobs, satellite dishes, and ventilation fans for up to five days off-grid without requiring solar or alternator inputs.",
    ],
    specs: [
      { label: "Cell Chemistry", value: "Prismatic LiFePO4 (Lithium)" },
      { label: "Weather Rating", value: "IP67 waterproof + active heat mats" },
      { label: "BMS Safety", value: "Active balancing + overcurrent fuse" },
      { label: "Design Life", value: "Up to 10 years / 4,000 cycles" },
    ],
  },
};

export async function generateStaticParams() {
  return Object.keys(systemsDatabase).map((system) => ({
    system: system,
  }));
}

interface SystemProps {
  params: Promise<{ system: string }>;
}

export default async function SystemLandingPage({ params }: SystemProps) {
  const resolvedParams = await params;
  const page = systemsDatabase[resolvedParams.system];

  if (!page) {
    notFound();
  }

  return (
    <div className="py-16 md:py-24 px-6 md:px-12 bg-obsidian">
      <div className="max-w-4xl mx-auto">
        
        {/* Header Title */}
        <div className="border-b border-pine pb-8 mb-12">
          <span className="font-technical text-xs text-brass uppercase tracking-widest block mb-2">
            INTEGRATED SYSTEM • {page.system.toUpperCase()}
          </span>
          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl text-chalk leading-tight mb-3">
            {page.title}
          </h1>
          <span className="font-technical text-[13px] text-mist tracking-widest uppercase block mt-2">
            {page.sub}
          </span>
        </div>

        {/* Copy details */}
        <div className="font-sans text-[15px] sm:text-[16px] text-parchment font-light leading-relaxed flex flex-col gap-6">
          <p className="font-display text-xl sm:text-2xl text-chalk font-medium uppercase tracking-wide border-l-4 border-brass pl-6 my-4">
            {page.description}
          </p>

          <p>{page.paragraphs[0]}</p>
          <p>{page.paragraphs[1]}</p>

          {/* Specs table */}
          <div className="bg-pine/20 border border-sage/30 p-8 my-8 plywood-edge">
            <span className="font-technical text-[10px] text-brass tracking-widest uppercase block mb-4">
              TECHNICAL INTEGRATION SPECIFICATIONS
            </span>
            <div className="flex flex-col gap-3 font-technical text-xs">
              {page.specs.map((spec) => (
                <div key={spec.label} className="flex justify-between py-2 border-b border-pine last:border-0">
                  <span className="text-mist uppercase">{spec.label}</span>
                  <span className="text-chalk">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>

          <p>{page.paragraphs[2]}</p>
        </div>

        {/* Dynamic CTA */}
        <div className="mt-20 border-t border-pine pt-12 text-center bg-pine/10 border border-sage/20 p-8 md:p-12 plywood-edge">
          <span className="font-technical text-[10px] text-brass tracking-[0.2em] uppercase block mb-3">
            BLUEPRINT SECURED BLUEPRINT?
          </span>
          <h3 className="font-display text-3xl text-chalk mb-4">
            Bespoke System Architecture Design
          </h3>
          <p className="font-sans text-[14px] text-parchment font-light max-w-xl mx-auto mb-8 leading-relaxed">
            Every vehicle we accept is fully customized. Complete our step-by-step design configuration form to secure your initial CAD spatial blueprint consultation.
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
