"use client";

import Link from "next/link";
import { Instagram, Youtube, ArrowUpRight } from "lucide-react";

export default function Footer() {
  const footerLinks = [
    { name: "Our Builds", href: "/builds" },
    { name: "The Process", href: "/process" },
    { name: "Technical Spec", href: "/components" },
    { name: "Start Configuration", href: "/configure" },
    { name: "Build Journal", href: "/journal" },
    { name: "About Workshop", href: "/about" },
    { name: "Contact & Visits", href: "/contact" },
  ];

  return (
    <footer className="bg-obsidian pt-16 pb-8 px-6 md:px-12 border-t border-[rgba(196,154,60,0.2)] relative z-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 pb-12 border-b border-pine">
        
        {/* Column 1: Brand & Tagline */}
        <div className="flex flex-col gap-4">
          <Link href="/" className="flex flex-col clickable">
            <span className="font-display text-chalk text-2xl font-medium tracking-[0.3em] leading-none">
              ALKOTAWORX
            </span>
            <span className="font-technical text-[10px] text-mist tracking-[0.25em] mt-1.5">
              VAN CONVERSIONS
            </span>
          </Link>
          <p className="font-sans text-[14px] text-parchment font-light leading-relaxed max-w-[320px] mt-2">
            Bespoke expedition-grade living spaces. Hand-crafted in Chesterfield, Derbyshire. Engineered for the places roads forget.
          </p>
          <div className="flex items-center gap-4 mt-2">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-sage flex items-center justify-center text-chalk hover:text-brass hover:border-brass transition-all clickable"
              aria-label="Instagram"
            >
              <Instagram size={18} />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-sage flex items-center justify-center text-chalk hover:text-brass hover:border-brass transition-all clickable"
              aria-label="YouTube"
            >
              <Youtube size={18} />
            </a>
          </div>
        </div>

        {/* Column 2: Navigation Links */}
        <div className="flex flex-col gap-4">
          <span className="font-technical text-[11px] text-mist tracking-[0.2em] uppercase">
            DIRECTORY
          </span>
          <nav className="grid grid-cols-2 gap-x-4 gap-y-2">
            {footerLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="font-sans text-[13px] text-parchment hover:text-brass transition-colors inline-flex items-center gap-1 group py-0.5 clickable"
              >
                {link.name}
                <ArrowUpRight size={12} className="opacity-0 -translate-y-0.5 translate-x-0.5 group-hover:opacity-100 transition-all duration-300" />
              </Link>
            ))}
          </nav>
        </div>

        {/* Column 3: Contact & Visit details */}
        <div className="flex flex-col gap-4">
          <span className="font-technical text-[11px] text-mist tracking-[0.2em] uppercase">
            WORKSHOP & ENQUIRIES
          </span>
          <div className="flex flex-col gap-2 font-sans text-[13px] text-parchment font-light">
            <span className="text-chalk font-normal">Alkota UK Workshop</span>
            <span>Chesterfield Road, Chesterfield</span>
            <span>Derbyshire, S41 9WN</span>
            <span className="mt-2 text-mist">
              Visits exclusively by appointment.
            </span>
          </div>
          <div className="flex flex-col gap-1 mt-2 font-technical text-[12px]">
            <a href="mailto:enquiries@alkotaworx.com" className="text-brass hover:underline clickable">
              enquiries@alkotaworx.com
            </a>
            <a href="tel:+441246000000" className="text-chalk hover:text-brass transition-colors clickable">
              +44 (0) 1246 000 000
            </a>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <span className="font-technical text-[11px] text-mist tracking-wider text-center md:text-left">
          © 2025 ALKOTAWORX. A DIVISION OF ALKOTA UK. ALL RIGHTS RESERVED.
        </span>
        <span className="font-technical text-[11px] text-mist tracking-wider flex gap-4">
          <Link href="/privacy" className="hover:text-brass transition-colors clickable">PRIVACY</Link>
          <Link href="/terms" className="hover:text-brass transition-colors clickable">TERMS</Link>
        </span>
      </div>
    </footer>
  );
}
