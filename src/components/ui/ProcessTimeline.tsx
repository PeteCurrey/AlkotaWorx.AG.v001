"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface Stage {
  number: string;
  title: string;
  duration: string;
  description: string;
  bullets: string[];
}

export default function ProcessTimeline() {
  const timelineRef = useRef<HTMLDivElement>(null);

  const stages: Stage[] = [
    {
      number: "01",
      title: "Architectural Layout & Design",
      duration: "Weeks 1–3",
      description: "Collaborate directly with our lead builder to map out the interior footprint. We generate 3D spatial models to optimize your living volume.",
      bullets: [
        "Interactive CAD spatial layouts",
        "Material board curation (linoleum, veneers, composites)",
        "Electrical zoning & load calculation analysis",
      ],
    },
    {
      number: "02",
      title: "Component Specifications",
      duration: "Weeks 4–5",
      description: "Configure your vehicle's mechanical and energy systems. We match specific off-grid requirements to battery capacity and suspension needs.",
      bullets: [
        "Victron Energy configuration detailing",
        "HVAC heating/cooling capacity matching",
        "Delta off-grid suspension specifications",
      ],
    },
    {
      number: "03",
      title: "Precision Workshop Fabrication",
      duration: "Weeks 6–18",
      description: "Our Chesterfield craftsmen begin work. We weld bespoke chassis accessories, fit cabinetry constructed with exposed plywood edges, and wire industrial-grade looms.",
      bullets: [
        "Laser-cut subframes and structural CNC cabinetry",
        "Multi-layer hydrophobic wool insulation wrap",
        "Mil-spec adhesive harness wiring runs",
      ],
    },
    {
      number: "04",
      title: "System Commissioning",
      duration: "Weeks 19–20",
      description: "Rigorous laboratory testing. We perform thermal chamber analysis, load-test battery banks to depletion, and finish road tuning.",
      bullets: [
        "5-stage pressurised water leak check",
        "Thermal camera HVAC insulation scan",
        "Victron power system load cycle testing",
      ],
    },
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".timeline-step",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: timelineRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    }, timelineRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={timelineRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {stages.map((stage) => (
        <div
          key={stage.number}
          className="timeline-step border border-pine bg-obsidian p-8 flex flex-col justify-between h-full plywood-edge transition-all duration-300 relative group"
        >
          {/* Top Stage Accent */}
          <div>
            <span className="font-display text-5xl text-[rgba(196,154,60,0.15)] group-hover:text-[rgba(196,154,60,0.4)] transition-colors duration-500 font-semibold block mb-4">
              {stage.number}
            </span>
            <span className="font-technical text-[10px] text-brass uppercase tracking-widest block mb-2">
              {stage.duration}
            </span>
            <h4 className="font-display text-2xl text-chalk mb-4 leading-tight">
              {stage.title}
            </h4>
            <p className="font-sans text-[14px] text-parchment font-light leading-relaxed mb-6">
              {stage.description}
            </p>
          </div>

          {/* Bullets List */}
          <ul className="space-y-2 mt-auto pt-4 border-t border-pine/50">
            {stage.bullets.map((bullet, idx) => (
              <li
                key={idx}
                className="font-sans text-[12px] text-mist flex items-start gap-2 leading-relaxed"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-brass mt-1.5 flex-shrink-0" />
                {bullet}
              </li>
            ))}
          </ul>

          {/* Exposed edge gold outline on hover */}
          <div className="absolute inset-0 border border-transparent group-hover:border-brass/30 transition-all duration-300 pointer-events-none" />
        </div>
      ))}
    </div>
  );
}
