import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

export default function AboutPage() {
  const values = [
    {
      title: "Precision",
      desc: "Every cabinetry joint is CNC-milled with sub-millimeter tolerances. Electrical systems utilize genuine tinned marine wiring running through dedicated wire conduits. We do not tolerate rattles, visual gaps, or compromises.",
    },
    {
      title: "Restraint",
      desc: "Luxury is not about excess; it is about restraint. We design clean, minimalist spatial layouts utilizing desaturated, harmonious color schemes. Visual elements remain hidden until required, keeping living spaces peaceful.",
    },
    {
      title: "Longevity",
      desc: "Our vehicles are built to outlast their chassis. We treat structures with hydrophobic insulation wraps and seal premium ply cabinetry with organic oils, ensuring your vehicle stands up to decades of global travel.",
    },
  ];

  const team = [
    {
      name: "Richard Alkota",
      role: "Lead Systems Engineer",
      bio: "Over 25 years of electrical engineering experience. Richard leads our power systems design, wire loom loom-harnesses runs, and laboratory testing.",
    },
    {
      name: "Elena Rostova",
      role: "Architectural Designer",
      bio: "Elena specializes in spatial volume optimization. She models all layout footprints, fabric selections, and composite materialboards.",
    },
    {
      name: "Marcus Vance",
      role: "Master Cabinet Builder",
      bio: "An expert in fine British joinery. Marcus hand-crafts our exposed Baltic Plywood cabinet structures and seals cabinetry edges.",
    },
  ];

  return (
    <div className="py-16 md:py-24 px-6 md:px-12 bg-obsidian">
      <div className="max-w-7xl mx-auto">
        
        {/* Page Header */}
        <div className="max-w-3xl mb-16 md:mb-20">
          <span className="font-technical text-xs text-brass tracking-widest uppercase block mb-2">
            OUR LEGACY & VALUES
          </span>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-chalk leading-tight mb-4">
            Chesterfield Coachbuilding
          </h1>
          <p className="font-sans text-[15px] sm:text-[17px] text-parchment font-light leading-relaxed">
            AlkotaWorx operates as the premium overland custom build division of Alkota UK. Nestled in Chesterfield, Derbyshire, our workshop floor brings industrial power engineering and fine marine joinery standards under one single roof.
          </p>
        </div>

        {/* Backstory Alternating Visual Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24 md:mb-32">
          <div className="lg:col-span-7 relative h-[480px] overflow-hidden plywood-edge">
            <Image
              src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=800"
              alt="Chesterfield Coachbuilding Precision workshop bay"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="lg:col-span-5 flex flex-col gap-6 font-sans text-[14.5px] text-parchment font-light leading-relaxed">
            <span className="font-technical text-xs text-brass tracking-widest uppercase">
              THE WORKSHOP MATRICES
            </span>
            <h2 className="font-display text-3xl text-chalk">
              Bespoke Cabinetry & Marine Wire Standards
            </h2>
            <p>
              We established AlkotaWorx after noticing a complete gap in the market: coachbuilt van conversions either featured weak domestic construction that rattled apart offroad, or had poor electrical harnesses prone to failure.
            </p>
            <p>
              By leveraging Alkota UK’s massive industrial capability, we developed structural composites and tinned marine copper wiring configurations capable of weathering active, global overlanding voyages.
            </p>
            <p className="text-mist">
              Every build is fully documented, drawing unique electrical schematics and custom CAD footprint folders that remain archived in our systems for client longevity.
            </p>
          </div>
        </div>

        {/* Brand Values (3 columns) */}
        <div className="mb-24 md:mb-32">
          <div className="mb-12 border-b border-pine pb-4">
            <span className="font-technical text-xs text-brass tracking-widest uppercase">
              OUR GUIDING TENETS
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v) => (
              <div key={v.title} className="bg-pine/10 border border-sage/20 p-8 plywood-edge group hover:border-brass/30 transition-all duration-300">
                <span className="font-technical text-xs text-brass uppercase tracking-widest block mb-4">
                  VALUE / {v.title}
                </span>
                <h3 className="font-display text-2xl text-chalk mb-4">
                  {v.title}
                </h3>
                <p className="font-sans text-[13.5px] text-parchment font-light leading-relaxed">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Team bios cards */}
        <div className="mb-24 md:mb-32">
          <div className="mb-12 border-b border-pine pb-4">
            <span className="font-technical text-xs text-brass tracking-widest uppercase">
              MEET THE CRAFTSMEN
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member) => (
              <div key={member.name} className="bg-pine/20 border border-sage/20 p-8 plywood-edge flex flex-col justify-between h-full group hover:border-brass/30 transition-all">
                <div>
                  <span className="font-technical text-[10px] text-brass tracking-wider uppercase block mb-1">
                    {member.role}
                  </span>
                  <h4 className="font-display text-2xl text-chalk mb-4">
                    {member.name}
                  </h4>
                  <p className="font-sans text-[13.5px] text-parchment font-light leading-relaxed">
                    {member.bio}
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-pine/30 text-right">
                  <span className="font-technical text-[9px] text-mist tracking-widest">
                    CHESTERFIELD WORKSHOP
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Volume Restriction Statement */}
        <div className="bg-[#0e1611] border border-brass/20 p-12 md:p-20 text-center plywood-edge">
          <span className="font-technical text-xs text-brass tracking-widest uppercase block mb-4">
            COMMISSION CONSTRAINT
          </span>
          <h2 className="font-display text-3xl sm:text-5xl text-chalk mb-6 max-w-2xl mx-auto leading-tight">
            Strictly Limited to 12 Conversions Per Year
          </h2>
          <p className="font-sans text-[15px] sm:text-[16px] text-parchment font-light max-w-2xl mx-auto leading-relaxed mb-8">
            We refuse to rush. To protect quality, maintain sub-millimeter tolerances, and ensure that Richard, Elena, and Marcus can personally inspect every wire harness and cabinetry joint, we accept only 12 commissions annually.
          </p>
          <div className="flex justify-center">
            <Link
              href="/configure"
              className="inline-flex items-center gap-2 px-8 py-4 bg-brass text-obsidian font-sans text-xs font-semibold uppercase tracking-[0.15em] transition-all hover:bg-chalk clickable"
            >
              REQUEST 2026 SLOT
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
