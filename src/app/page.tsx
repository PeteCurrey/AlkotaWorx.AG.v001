"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronDown, Calendar, MessageSquare } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BuildCard from "@/components/ui/BuildCard";
import ProcessTimeline from "@/components/ui/ProcessTimeline";
import SupplierGrid from "@/components/ui/SupplierGrid";
import QuoteBlock from "@/components/ui/QuoteBlock";

const featuredBuilds = [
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
];

export default function HomePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const horizontalSectionRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // 1. Hero text staggered entrances
      gsap.fromTo(
        ".hero-title-line",
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.15, ease: "power4.out" }
      );
      
      gsap.fromTo(
        ".hero-subtitle",
        { opacity: 0 },
        { opacity: 1, duration: 1.5, delay: 0.8, ease: "power2.out" }
      );

      // 2. Horizontal scroll for Recent Builds (desktop only)
      const pinTrigger = ScrollTrigger.create({
        trigger: horizontalSectionRef.current,
        pin: true,
        start: "top top",
        end: () => `+=${scrollContainerRef.current?.offsetWidth || 1000}`,
        scrub: 1,
        animation: gsap.to(scrollContainerRef.current, {
          x: () => -(scrollContainerRef.current!.scrollWidth - window.innerWidth + 120),
          ease: "none",
        }),
      });

      // 3. Parallax workshop image
      gsap.to(".parallax-img", {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: ".parallax-trigger",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      return () => {
        pinTrigger.kill();
      };
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="overflow-x-hidden">
      
      {/* 1. HERO SECTION (Cinema Mood Banner) */}
      <section className="relative w-full h-[calc(100vh-88px)] flex items-center justify-center bg-obsidian overflow-hidden">
        {/* Placeholder Dark Cinematic Background Graphic */}
        <div className="absolute inset-0 w-full h-full bg-gradient-to-b from-[#0e1611]/80 via-transparent to-obsidian z-10" />
        <div className="absolute inset-0 w-full h-full opacity-35 z-0">
          <Image
            src="https://images.unsplash.com/photo-1533873984035-25970ab07461?auto=format&fit=crop&q=80&w=1920"
            alt="AlkotaWorx Workshop Base"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Hero Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 text-center flex flex-col items-center">
          <span className="font-technical text-xs md:text-sm text-brass tracking-[0.3em] uppercase mb-4 md:mb-6 hero-subtitle opacity-0">
            EXPEDITION GRADE • ARCHITECTURAL DESIGN
          </span>
          
          <h1 className="font-display text-4xl sm:text-6xl md:text-8xl text-chalk font-normal tracking-tight leading-[1.05] max-w-5xl mb-8">
            <span className="block overflow-hidden h-fit">
              <span className="block hero-title-line opacity-0">Crafting Mobile</span>
            </span>
            <span className="block overflow-hidden h-fit">
              <span className="block hero-title-line opacity-0 text-brass font-bold font-display uppercase tracking-wider">Living Volumes</span>
            </span>
          </h1>

          <p className="font-sans text-[15px] sm:text-[18px] text-parchment font-light max-w-2xl leading-relaxed mb-10 hero-subtitle opacity-0">
            Hand-building expedition-grade, bespoke overland vehicles. Limited to 12 architectural commissions per year in our Chesterfield workshop.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 hero-subtitle opacity-0">
            <Link
              href="/configure"
              className="px-8 py-4 bg-brass text-obsidian font-sans text-xs font-semibold uppercase tracking-[0.15em] transition-all hover:bg-chalk clickable"
            >
              START DESIGN WIZARD
            </Link>
            <Link
              href="/builds"
              className="px-8 py-4 border border-sage hover:border-brass text-chalk hover:text-brass font-sans text-xs font-semibold uppercase tracking-[0.15em] transition-all clickable"
            >
              VIEW BUILD GALLERY
            </Link>
          </div>
        </div>

        {/* Scrolling Indicator Accent */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2">
          <span className="font-technical text-[9px] text-mist tracking-widest uppercase">SCROLL</span>
          <div className="w-[1px] h-10 bg-sage/30 overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-full bg-brass origin-top animate-scroll-vertical" />
          </div>
        </div>
      </section>

      {/* 2. BRAND POSITIONING STATEMENT */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-obsidian border-t border-pine">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Large Quote Statement (5 cols) */}
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-parchment leading-tight font-medium uppercase pl-6 border-l-4 border-brass">
              &ldquo;We do not build campervans. We engineer expedition-grade, architecturally designed land shelters built to withstand a lifetime of overlanding.&rdquo;
            </h2>
          </div>
          {/* Copy Blocks (7 cols) */}
          <div className="lg:col-span-6 flex flex-col gap-6 font-sans text-[15px] text-parchment font-light leading-relaxed">
            <span className="font-technical text-xs text-brass tracking-widest uppercase font-semibold">
              THE CHESTERFIELD LEGACY
            </span>
            <p>
              Operating out of Alkota UK’s industrial engineering division in Chesterfield, **AlkotaWorx** marries rugged, commercial-grade electrical frameworks with fine British cabinetry. Every campervan conversion we undertake starts with a blank shell and a comprehensive spatial design brief.
            </p>
            <p>
              By utilizing high-performance building composite skins, genuine marine wiring harnesses, and premium CNC plywood details, we build overland platforms that do not rattle, rot, or restrict your path. We strictly enforce a volume restriction of fewer than **12 builds per year** to preserve structural integrity and maintain an uncompromising standard of fabrication.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 font-sans text-xs font-semibold text-brass uppercase tracking-[0.15em] hover:text-chalk transition-colors mt-2 clickable"
            >
              LEARN ABOUT OUR WORKSHOP
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. RECENT BUILDS (HORIZONTAL PINNED SCROLL) */}
      <section
        ref={horizontalSectionRef}
        className="hidden lg:block h-screen bg-[#0e1611] overflow-hidden"
      >
        <div className="h-full flex flex-col justify-center px-12 relative">
          {/* Header Title */}
          <div className="absolute top-16 left-12 max-w-xl z-20">
            <span className="font-technical text-xs text-brass tracking-widest uppercase block mb-2">
              PORTFOLIO SHOWCASE
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-chalk">
              Bespoke Configurations
            </h2>
          </div>

          {/* GSAP Scroll Container */}
          <div
            ref={scrollContainerRef}
            className="flex gap-8 items-center pl-[20%] pr-24 w-max"
          >
            {featuredBuilds.map((build) => (
              <div key={build.slug} className="w-[500px] flex-shrink-0">
                <BuildCard build={build} />
              </div>
            ))}
          </div>

          <div className="absolute bottom-16 left-12 z-20 flex items-center gap-2">
            <span className="font-technical text-[10px] text-mist tracking-widest uppercase">
              DRAG OR SCROLL TO NAVIGATE
            </span>
            <ArrowRight size={14} className="text-brass animate-pulse-slow" />
          </div>
        </div>
      </section>

      {/* Mobile recent builds fallback (standard scroll column) */}
      <section className="lg:hidden py-16 px-6 bg-[#0e1611]">
        <div className="mb-12">
          <span className="font-technical text-xs text-brass tracking-widest uppercase block mb-2">
            PORTFOLIO SHOWCASE
          </span>
          <h2 className="font-display text-3xl text-chalk">
            Bespoke Configurations
          </h2>
        </div>
        <div className="flex flex-col gap-8">
          {featuredBuilds.map((build) => (
            <BuildCard key={build.slug} build={build} />
          ))}
        </div>
      </section>

      {/* 4. THE PROCESS (TEASER) */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-obsidian">
        <div className="max-w-7xl mx-auto">
          {/* Title Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="font-technical text-xs text-brass tracking-widest uppercase block mb-2">
                WORKFLOW EXCELLENCE
              </span>
              <h2 className="font-display text-4xl md:text-5xl text-chalk">
                From Shell to Sanctuary
              </h2>
            </div>
            <Link
              href="/process"
              className="font-sans text-xs font-semibold uppercase tracking-[0.15em] px-6 py-3 border border-sage text-chalk hover:text-brass hover:border-brass transition-all clickable"
            >
              EXPLORE OUR FULL PROCESS
            </Link>
          </div>

          {/* Timeline Component */}
          <ProcessTimeline />
        </div>
      </section>

      {/* 5. COMPONENT EXCELLENCE (SUPPLIERS) */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-pine/10 border-t border-b border-pine">
        <div className="max-w-7xl mx-auto">
          {/* Title Header */}
          <div className="max-w-3xl mb-16">
            <span className="font-technical text-xs text-brass tracking-widest uppercase block mb-2">
              ENGINEERING STANDARDS
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-chalk mb-4">
              Premium Supplier Ecosystem
            </h2>
            <p className="font-sans text-[15px] text-parchment font-light leading-relaxed">
              We exclusively specify industrial-grade component groups. Our partnerships ensure that replacement components and global support networks remain available wherever your tracks take you.
            </p>
          </div>

          {/* Supplier Grid Component */}
          <SupplierGrid />
        </div>
      </section>

      {/* 6. PHOTOGRAPHY FEATURE (FULL BLEED PARALLAX) */}
      <section className="parallax-trigger relative w-full h-[60vh] md:h-[80vh] overflow-hidden bg-obsidian">
        <div className="absolute inset-0 w-full h-full bg-black/40 z-10 pointer-events-none" />
        <div className="parallax-img absolute -top-[10%] left-0 w-full h-[120%] z-0">
          <Image
            src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1920"
            alt="Chesterfield Workshop Precision Tooling"
            fill
            className="object-cover"
          />
        </div>
        
        {/* Parallax Content Box Overlay */}
        <div className="absolute inset-0 z-20 flex items-center justify-center p-6 text-center">
          <div className="bg-obsidian/90 backdrop-blur-md border border-[rgba(196,154,60,0.2)] p-8 md:p-16 max-w-2xl plywood-edge">
            <span className="font-technical text-[10px] text-brass tracking-widest uppercase block mb-4">
              QUALITY INTEGRITY
            </span>
            <h3 className="font-display text-3xl md:text-4xl text-chalk mb-4">
              Precision Crafted in Chesterfield
            </h3>
            <p className="font-sans text-[14px] text-parchment font-light leading-relaxed">
              Every screw, wiring runs harness, and custom joinery seam undergoes strict inspections. Our workshop floor is open to active clients by private schedule.
            </p>
          </div>
        </div>
      </section>

      {/* 7. SOCIAL PROOF (TESTIMONIALS) */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-obsidian">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-technical text-xs text-brass tracking-widest uppercase block mb-2">
              VERIFIED ADVENTURES
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-chalk">
              Endorsed by Overlanders
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="bg-pine/20 border border-sage/20 p-8 flex flex-col justify-between plywood-edge relative group hover:border-brass/30 transition-all duration-300">
              <span className="font-display text-[90px] text-[rgba(196,154,60,0.06)] absolute top-2 left-4 select-none pointer-events-none">“</span>
              <p className="font-sans text-[14.5px] text-parchment font-medium uppercase tracking-wider mb-8 relative z-10">
                &ldquo;Our Land Nomad Mercedes Sprinter has completed 22,000 miles across the Highlands and Norway. The Victron system has not dropped below 40% even through freezing winters. Not a single rattle from the cabinets.&rdquo;
              </p>
              <div className="pt-4 border-t border-pine/50">
                <span className="font-display text-lg text-chalk block">Dr. Marcus Vance</span>
                <span className="font-technical text-[10px] text-brass uppercase tracking-wider block mt-1">Expedition Owner • Sprinter AWD</span>
              </div>
            </div>

            <div className="bg-pine/20 border border-sage/20 p-8 flex flex-col justify-between plywood-edge relative group hover:border-brass/30 transition-all duration-300">
              <span className="font-display text-[90px] text-[rgba(196,154,60,0.06)] absolute top-2 left-4 select-none pointer-events-none">“</span>
              <p className="font-sans text-[14.5px] text-parchment font-medium uppercase tracking-wider mb-8 relative z-10">
                &ldquo;The spatial volume engineering in our Peak Edition is phenomenal. The composite panel construction stands up to heavy offroad vibration, and our Starlink integration is completely flush with the roof skin.&rdquo;
              </p>
              <div className="pt-4 border-t border-pine/50">
                <span className="font-display text-lg text-chalk block">Helen & Stuart Kemp</span>
                <span className="font-technical text-[10px] text-brass uppercase tracking-wider block mt-1">Overland Owners • Crafter AWD</span>
              </div>
            </div>

            <div className="bg-pine/20 border border-sage/20 p-8 flex flex-col justify-between plywood-edge relative group hover:border-brass/30 transition-all duration-300">
              <span className="font-display text-[90px] text-[rgba(196,154,60,0.06)] absolute top-2 left-4 select-none pointer-events-none">“</span>
              <p className="font-sans text-[14.5px] text-parchment font-medium uppercase tracking-wider mb-8 relative z-10">
                &ldquo;Alkota UK’s commercial power heritage is clear. The wiring runs look like aircraft avionics. They handled every aspect of the build with incredible restraint and precision. A masterclass in coachbuilding.&rdquo;
              </p>
              <div className="pt-4 border-t border-pine/50">
                <span className="font-display text-lg text-chalk block">Arthur Pendelton</span>
                <span className="font-technical text-[10px] text-brass uppercase tracking-wider block mt-1">Stealth Owner • MAN TGE 4x4</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CTA CONVERSION BANNER */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-obsidian border-t border-pine relative z-10">
        <div className="max-w-5xl mx-auto bg-[#0e1611] border border-[rgba(196,154,60,0.2)] p-12 md:p-20 text-center plywood-edge relative overflow-hidden">
          <div className="absolute -top-32 -left-32 w-64 h-64 bg-brass/5 rounded-full filter blur-3xl pointer-events-none" />
          <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-sage/5 rounded-full filter blur-3xl pointer-events-none" />

          <span className="font-technical text-xs text-brass tracking-[0.25em] uppercase block mb-4">
            BEGIN YOUR CONFIGURATION
          </span>
          
          <h2 className="font-display text-3xl sm:text-5xl text-chalk mb-6 leading-tight">
            Commission Your Custom Shell
          </h2>
          
          <p className="font-sans text-[15px] sm:text-[17px] text-parchment font-light max-w-2xl mx-auto leading-relaxed mb-10">
            Secure one of our limited 2026 build allocations. Start our step-by-step configuration wizard or schedule a Chesterfield workshop consultation call.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 max-w-md mx-auto">
            <Link
              href="/configure"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-brass text-obsidian font-sans text-xs font-semibold uppercase tracking-[0.15em] transition-all hover:bg-chalk clickable"
            >
              <MessageSquare size={16} />
              START WIZARD
            </Link>
            
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 border border-sage text-chalk hover:text-brass hover:border-brass font-sans text-xs font-semibold uppercase tracking-[0.15em] transition-all clickable"
            >
              <Calendar size={16} />
              BOOK APPOINTMENT
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
