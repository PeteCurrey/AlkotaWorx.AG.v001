"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface BuildCardProps {
  build: {
    slug: string;
    name: string;
    category: string;
    image: string;
    baseVehicle: string;
    price: string;
    electrical?: string;
    sleeping?: string;
  };
}

export default function BuildCard({ build }: BuildCardProps) {
  return (
    <Link
      href={`/builds/${build.slug}`}
      className="group block relative w-full h-[600px] md:h-[720px] overflow-hidden plywood-edge bg-pine transition-all duration-500 clickable"
    >
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full transition-transform duration-700 ease-out group-hover:scale-104">
        <Image
          src={build.image}
          alt={build.name}
          fill
          sizes="(max-width: 768px) 100vw, 580px"
          className="object-cover object-center filter brightness-90 group-hover:brightness-75 transition-all duration-500"
          priority
        />
        {/* Darkening Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-80" />
      </div>

      {/* Category Pill Tag (top-right) */}
      <div className="absolute top-6 right-6 z-20">
        <span className="font-technical text-[10px] uppercase tracking-widest bg-brass text-obsidian px-3 py-1.5 font-medium">
          {build.category}
        </span>
      </div>

      {/* Bottom Info Overlay */}
      <div className="absolute bottom-0 left-0 w-full p-8 z-20 flex flex-col gap-3">
        {/* Van Base Details */}
        <span className="font-technical text-xs text-mist uppercase tracking-widest">
          {build.baseVehicle}
        </span>

        {/* Build Title */}
        <h3 className="font-display text-3xl md:text-4xl text-chalk leading-tight">
          {build.name}
        </h3>

        {/* Price and Action Button Row */}
        <div className="flex items-center justify-between mt-2 pt-4 border-t border-[rgba(242,237,230,0.1)]">
          <span className="font-technical text-sm text-brass font-medium">
            {build.price}
          </span>
          
          {/* Hover View indicator */}
          <span className="font-sans text-[13px] font-medium uppercase tracking-[0.15em] text-chalk inline-flex items-center gap-2 opacity-0 -translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
            VIEW BUILD
            <ArrowRight size={14} className="text-brass" />
          </span>
        </div>
      </div>

      {/* Inner Hover Border Detail (Exposed Plywood reference) */}
      <div className="absolute inset-0 border border-transparent group-hover:border-brass transition-colors duration-500 pointer-events-none z-30" />
    </Link>
  );
}
