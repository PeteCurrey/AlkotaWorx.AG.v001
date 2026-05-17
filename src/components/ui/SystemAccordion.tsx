"use client";

import { useState, useRef } from "react";
import { Plus, Minus } from "lucide-react";
import { gsap } from "gsap";

interface SpecItem {
  label: string;
  value: string;
}

interface SystemAccordionProps {
  title: string;
  specs: SpecItem[];
  defaultOpen?: boolean;
}

export default function SystemAccordion({
  title,
  specs,
  defaultOpen = false,
}: SystemAccordionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const contentRef = useRef<HTMLDivElement>(null);
  const contentInnerRef = useRef<HTMLDivElement>(null);

  const toggleAccordion = () => {
    if (!contentRef.current || !contentInnerRef.current) return;

    const targetHeight = contentInnerRef.current.offsetHeight;

    if (!isOpen) {
      // Animate open
      gsap.to(contentRef.current, {
        height: targetHeight,
        opacity: 1,
        duration: 0.4,
        ease: "power2.out",
        onComplete: () => {
          if (contentRef.current) contentRef.current.style.height = "auto";
        },
      });
      setIsOpen(true);
    } else {
      // Animate closed
      gsap.to(contentRef.current, {
        height: 0,
        opacity: 0,
        duration: 0.4,
        ease: "power2.inOut",
      });
      setIsOpen(false);
    }
  };

  return (
    <div className="border-b border-pine py-4">
      {/* Header Button */}
      <button
        onClick={toggleAccordion}
        className="w-full flex items-center justify-between py-2 text-left group clickable"
      >
        <span className="font-display text-xl md:text-2xl text-chalk group-hover:text-brass transition-colors">
          {title}
        </span>
        <span className="w-8 h-8 rounded-full border border-sage flex items-center justify-center text-mist group-hover:text-brass group-hover:border-brass transition-all duration-300">
          {isOpen ? <Minus size={14} /> : <Plus size={14} />}
        </span>
      </button>

      {/* GSAP Expandable Drawer */}
      <div
        ref={contentRef}
        className="overflow-hidden transition-all duration-100"
        style={{
          height: defaultOpen ? "auto" : 0,
          opacity: defaultOpen ? 1 : 0,
        }}
      >
        <div ref={contentInnerRef} className="pt-4 pb-6">
          <div className="grid grid-cols-1 gap-y-3 bg-obsidian border border-sage/30 p-6">
            {specs.map((spec, i) => (
              <div
                key={i}
                className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1 py-1.5 border-b border-pine/50 last:border-0"
              >
                <span className="font-technical text-xs text-mist uppercase tracking-wider">
                  {spec.label}
                </span>
                <span className="font-sans text-[14px] text-parchment font-light">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
