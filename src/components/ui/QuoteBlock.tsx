"use client";

interface QuoteBlockProps {
  quote: string;
  author: string;
  role?: string;
}

export default function QuoteBlock({ quote, author, role }: QuoteBlockProps) {
  return (
    <div className="relative pl-8 md:pl-12 border-l-2 border-brass/50 py-4 max-w-4xl mx-auto my-12">
      {/* Decorative backdrop quotation symbol */}
      <span className="absolute left-2 top-0 font-display text-[120px] text-[rgba(196,154,60,0.06)] select-none pointer-events-none leading-none -translate-x-1/2 -translate-y-[15px]">
        “
      </span>
      
      <blockquote className="font-display text-2xl md:text-3xl lg:text-4xl text-parchment font-medium uppercase leading-relaxed tracking-wider">
        {quote}
      </blockquote>
      
      <cite className="block mt-6 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
        <span className="font-sans text-sm text-chalk font-medium tracking-wide">
          {author}
        </span>
        {role && (
          <>
            <span className="hidden sm:inline text-sage">•</span>
            <span className="font-technical text-[11px] text-mist tracking-wider uppercase">
              {role}
            </span>
          </>
        )}
      </cite>
    </div>
  );
}
