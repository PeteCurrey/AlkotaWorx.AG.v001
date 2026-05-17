import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen } from "lucide-react";

const articles = [
  {
    slug: "victron-energy-design-guide",
    title: "Victron Energy System Architecture: Building a 1000Ah Mobile Grid",
    excerpt: "An in-depth breakdown of our dual MultiPlus-II parallel configurations, Wakespeed DC alternators, and active Fogstar traction cells balancing protocols.",
    category: "Technical Guide",
    date: "May 12, 2025",
    readTime: "12 Min Read",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=600",
  },
  {
    slug: "hydrophobic-wool-insulation-analysis",
    title: "Thermal Insulation Analysis: Why Hydrophobic Wool Outperforms Synthetics",
    excerpt: "We analyze thermal camera scans of winter test commissions to demonstrate the R-value integrity and condensation controls of sheep wool composite layers.",
    category: "Engineering Analysis",
    date: "April 28, 2025",
    readTime: "8 Min Read",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600",
  },
  {
    slug: "sprinter-4x4-suspension-falcon",
    title: "Taming the Trail: Mercedes Sprinter 4x4 Falcon Reservoir Shock Tuning",
    excerpt: "Our engineering team reviews road-handling metrics after retrofitting a Van Compass Stage 3 lift and tuning adjustable piggyback dampers.",
    category: "Road Testing",
    date: "April 15, 2025",
    readTime: "10 Min Read",
    image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=600",
  },
];

export default function JournalPage() {
  return (
    <div className="py-16 md:py-24 px-6 md:px-12 bg-obsidian">
      <div className="max-w-7xl mx-auto">
        
        {/* Page Header */}
        <div className="max-w-3xl mb-16 md:mb-20">
          <span className="font-technical text-xs text-brass tracking-widest uppercase block mb-2">
            THE ALKOTAWORX JOURNAL
          </span>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-chalk leading-tight mb-4">
            Technical Logs & Diaries
          </h1>
          <p className="font-sans text-[15px] sm:text-[17px] text-parchment font-light leading-relaxed">
            Read comprehensive systems guides, spatial architectural diaries, and laboratory testing logs directly from our Chesterfield coachbuilding floor.
          </p>
        </div>

        {/* Articles Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/journal/${article.slug}`}
              className="group bg-pine/10 border border-sage/20 p-6 flex flex-col justify-between h-full plywood-edge transition-all hover:bg-pine/30 hover:border-brass/30 clickable"
            >
              {/* Cover Image & Metadata */}
              <div>
                <div className="relative h-48 w-full overflow-hidden mb-6 border border-sage/10">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-103"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="font-technical text-[9px] uppercase tracking-widest bg-brass text-obsidian px-2.5 py-1 font-semibold">
                      {article.category}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 font-technical text-[10px] text-mist mb-3">
                  <span>{article.date}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <BookOpen size={10} />
                    {article.readTime}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl text-chalk leading-snug group-hover:text-brass transition-colors mb-3">
                  {article.title}
                </h3>

                <p className="font-sans text-[13px] text-parchment font-light leading-relaxed mb-6">
                  {article.excerpt}
                </p>
              </div>

              {/* Action link */}
              <div className="pt-4 border-t border-pine/30 flex justify-between items-center mt-auto">
                <span className="font-sans text-[11px] font-semibold text-chalk uppercase tracking-widest group-hover:text-brass transition-colors">
                  READ ARTICLE
                </span>
                <ArrowRight size={14} className="text-brass -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300" />
              </div>
            </Link>
          ))}
        </div>

      </div>
    </div>
  );
}
