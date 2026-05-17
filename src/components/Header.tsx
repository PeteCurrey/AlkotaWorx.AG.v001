"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  const navLinks = [
    { name: "Builds", href: "/builds" },
    { name: "Process", href: "/process" },
    { name: "Components", href: "/components" },
    { name: "Configure", href: "/configure" },
    { name: "Journal", href: "/journal" },
    { name: "Contact", href: "/contact" },
  ];

  useEffect(() => {
    // ScrollTrigger to toggle header background class on scroll
    gsap.registerPlugin(ScrollTrigger);

    const trigger = ScrollTrigger.create({
      start: "top -80px",
      onEnter: () => {
        gsap.to(headerRef.current, {
          backgroundColor: "rgba(13, 20, 16, 0.92)",
          backdropFilter: "blur(12px)",
          borderBottomColor: "rgba(196, 154, 60, 0.1)",
          duration: 0.4,
          ease: "power2.out",
        });
      },
      onLeaveBack: () => {
        gsap.to(headerRef.current, {
          backgroundColor: "rgba(13, 20, 16, 0)",
          backdropFilter: "blur(0px)",
          borderBottomColor: "rgba(196, 154, 60, 0)",
          duration: 0.4,
          ease: "power2.out",
        });
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  // Close mobile menu on navigate
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <>
      <header
        ref={headerRef}
        className="fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b border-transparent py-4 px-6 md:px-12 flex items-center justify-between"
      >
        {/* Brand / Logo */}
        <Link href="/" className="flex flex-col group clickable">
          <span className="font-display text-chalk text-2xl md:text-3xl font-medium tracking-[0.3em] leading-none transition-colors group-hover:text-brass">
            ALKOTAWORX
          </span>
          <span className="font-technical text-[10px] md:text-[11px] text-mist tracking-[0.25em] mt-1.5 transition-colors group-hover:text-chalk">
            VAN CONVERSIONS
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8 xl:gap-12">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`font-sans text-[13px] font-medium uppercase tracking-[0.15em] transition-colors relative py-1 clickable ${
                pathname === link.href ? "text-brass" : "text-chalk hover:text-brass"
              }`}
            >
              {link.name}
              {pathname === link.href && (
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-brass animate-pulse-slow" />
              )}
            </Link>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden lg:block">
          <Link
            href="/configure"
            className="font-sans text-[12px] font-medium uppercase tracking-[0.15em] px-6 py-3 border border-brass text-brass transition-all duration-300 hover:bg-brass hover:text-obsidian clickable"
          >
            START YOUR BUILD
          </Link>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={toggleMobileMenu}
          className="lg:hidden text-chalk hover:text-brass transition-colors p-2 z-55 clickable"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </header>

      {/* Full-Screen Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 w-full h-screen bg-forest z-40 flex flex-col justify-center px-8 md:px-16 transition-all duration-500 ease-in-out lg:hidden ${
          mobileMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-full pointer-events-none"
        }`}
      >
        <div className="flex flex-col gap-6 md:gap-8">
          {navLinks.map((link, i) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="font-display text-4xl md:text-5xl font-light text-chalk hover:text-brass transition-colors tracking-wide clickable"
              style={{
                transitionDelay: mobileMenuOpen ? `${i * 75}ms` : "0ms",
                transform: mobileMenuOpen ? "translateY(0)" : "translateY(20px)",
                opacity: mobileMenuOpen ? 1 : 0,
                transitionProperty: "transform, opacity, color",
              }}
            >
              {link.name}
            </Link>
          ))}
          <div
            className="mt-8 pt-8 border-t border-sage"
            style={{
              transitionDelay: mobileMenuOpen ? `${navLinks.length * 75}ms` : "0ms",
              transform: mobileMenuOpen ? "translateY(0)" : "translateY(20px)",
              opacity: mobileMenuOpen ? 1 : 0,
              transitionProperty: "transform, opacity",
            }}
          >
            <Link
              href="/configure"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-block w-full text-center font-sans text-sm font-medium uppercase tracking-[0.15em] py-4 bg-brass text-obsidian text-center transition-opacity hover:opacity-90 clickable"
            >
              START YOUR BUILD
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
