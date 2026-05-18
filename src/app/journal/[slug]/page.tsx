import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, BookOpen, Clock, User } from "lucide-react";
import ProgressBar from "@/components/ui/ProgressBar";
import QuoteBlock from "@/components/ui/QuoteBlock";

interface ArticleData {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  authorRole: string;
  image: string;
  intro: string;
  bodyParagraphs: string[];
  pullQuote: string;
  pullQuoteAuthor: string;
  specs?: { label: string; value: string }[];
}

const articlesDatabase: Record<string, ArticleData> = {
  "victron-energy-design-guide": {
    slug: "victron-energy-design-guide",
    title: "Victron Energy System Architecture: Building a 1000Ah Mobile Grid",
    category: "Technical Guide",
    date: "May 12, 2025",
    readTime: "12 Min Read",
    author: "Richard Alkota",
    authorRole: "Lead Systems Engineer",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=1200",
    intro: "Building an autonomous off-grid electrical grid requires commercial-grade resilience. We break down the design system behind our 1000Ah parallel traction cell architecture.",
    bodyParagraphs: [
      "To power hydronic underfloor heating, high-induction stoves, and satellite transceivers simultaneously, standard recreational van batteries are completely insufficient. Our systems operate on a solid Fogstar LiFePO4 traction cell foundation. By running five 200Ah smart cells in parallel, we establish a robust 1000Ah reserve capacity.",
      "The electrical heart is managed by dual parallel Victron MultiPlus-II 3000VA smart inverter-chargers. This configuration produces up to 6000W of continuous 230V AC output with dual-zone active thermal controls. Recessed Wakespeed smart regulators supervise high-output secondary alternators on the van chassis, delivering up to 120A charging currents directly while in transit.",
      "Safety remains our paramount concern. All DC distribution is completed via solid copper busbars housed in custom CNC-routed non-conductive enclosures. Recessed fast-blow automotive fuses protect individual circuit branches, while tinned marine-grade harnesses eliminate oxidation vectors entirely.",
    ],
    pullQuote: "Recreational plastic wiring has no place in a serious overlanding vehicle. We construct our electrical buses to the same standards as commercial marine vessels.",
    pullQuoteAuthor: "Richard Alkota",
    specs: [
      { label: "Nominal Voltage", value: "12.8V DC" },
      { label: "Reserve Battery Bank", value: "1,000Ah (12.8kWh)" },
      { label: "Continuous Inverter Output", value: "6,000 Watts" },
      { label: "Active Charger Current", value: "240 Amps AC-DC" },
    ],
  },
  "hydrophobic-wool-insulation-analysis": {
    slug: "hydrophobic-wool-insulation-analysis",
    title: "Thermal Insulation Analysis: Why Hydrophobic Wool Outperforms Synthetics",
    category: "Engineering Analysis",
    date: "April 28, 2025",
    readTime: "8 Min Read",
    author: "Elena Rostova",
    authorRole: "Architectural Designer",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200",
    intro: "Condensation is the silent killer of custom van builds. We utilize thermal scan results to analyze how hydrophobic organic sheep wool maintains structural R-values.",
    bodyParagraphs: [
      "Campervans are subject to extreme thermal differentials. Warm breath and cooking heat inside encounter freezing sheet metal hulls on the exterior, creating massive condensation pools within wall voids. If left unprotected, standard fiberglass or plastic wool traps moisture against the steel, leading to structural rust and organic rot.",
      "AlkotaWorx exclusively specifies hydrophobic wool composites. Unlike synthetic fibers, organic sheep wool fibers naturally absorb up to 33% of their dry weight in vapor without losing structural insulative integrity. The wool dynamically releases moisture as humidity decreases, protecting inner cabinet cavities.",
      "In thermal imaging scans conducted in our climate chamber, builds wrapped in multi-layer wool composites demonstrated R-values of 6.8 with zero cold bridging points. By combining this with closed-cell acoustic foam layers, we maintain comfortable living volumes in extreme conditions.",
    ],
    pullQuote: "Insulation is not just about keeping the vehicle warm; it is about moisture regulation. Hydrophobic wool protects your structural chassis from internal corrosion.",
    pullQuoteAuthor: "Elena Rostova",
    specs: [
      { label: "Insulation R-Value", value: "6.8 (Double Layer)" },
      { label: "Vapor Absorption Max", value: "33% Dry Weight" },
      { label: "Sound Dampening Coefficient", value: "0.85 NRC" },
    ],
  },
  "sprinter-4x4-suspension-falcon": {
    slug: "sprinter-4x4-suspension-falcon",
    title: "Taming the Trail: Mercedes Sprinter 4x4 Falcon Reservoir Shock Tuning",
    category: "Road Testing",
    date: "April 15, 2025",
    readTime: "10 Min Read",
    author: "Marcus Vance",
    authorRole: "Master Cabinet Builder",
    image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=1200",
    intro: "Retrofitting an adjustable Falcon piggyback reservoir damper group drastically reduces body roll. We review road test metrics following suspension lift cycles.",
    bodyParagraphs: [
      "A fully-laden 4.1-ton expedition campervan carries a high center of gravity. Negotiating rutted mountain tracks or high-wind coastal passes creates massive vehicle sway, fatiguing drivers and straining interior cabinet joints. Standard factory Mercedes suspension components are simply not valved to regulate this momentum.",
      "To counter this, we integrate Van Compass Stage 3 suspension lift groups. Adjustable Falcon 3.3 fast-adjust reservoir shocks allow drivers to tune dampening stiffness across three distinct positions. Secondary custom leaf packs increase rear spring capacity to eliminate sagging entirely.",
      "Our road tests demonstrate a 40% reduction in lateral sway index and completely eliminated bottom-out events. Off-road traction is significantly increased, keeping the vehicle stable across rutted rock tracks and gravel washes.",
    ],
    pullQuote: "Chassis control is directly linked to interior structural integrity. High-performance suspension reduces cabinet strain and preserves cabinet joints.",
    pullQuoteAuthor: "Marcus Vance",
    specs: [
      { label: "Damper System", value: "Falcon 3.3 Reservoir Shocks" },
      { label: "Suspension Lift Height", value: "2.5-Inch Custom Lift" },
      { label: "Stabilizer Spring Rates", value: "+45% Rear Helper Pack" },
    ],
  },
};

export async function generateStaticParams() {
  return Object.keys(articlesDatabase).map((slug) => ({
    slug: slug,
  }));
}

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const resolvedParams = await params;
  const article = articlesDatabase[resolvedParams.slug];

  if (!article) {
    notFound();
  }

  // Schema.org Article metadata for search indexing
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "headline": article.title,
    "image": article.image,
    "datePublished": "2025-05-12T08:00:00+00:00",
    "author": {
      "@type": "Person",
      "name": article.author,
      "jobTitle": article.authorRole
    },
    "publisher": {
      "@type": "Organization",
      "name": "AlkotaWorx",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.alkotaworx.com/images/logo.png"
      }
    },
    "description": article.intro
  };

  return (
    <div className="bg-obsidian min-h-screen">
      
      {/* Dynamic top scroll progress bar */}
      <ProgressBar />

      {/* Structured SEO Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      {/* Article Container */}
      <article className="max-w-4xl mx-auto px-6 md:px-12 py-12">
        
        {/* Back Link */}
        <Link
          href="/journal"
          className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-widest text-brass hover:text-chalk transition-colors group mb-12 clickable"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          BACK TO JOURNAL
        </Link>

        {/* Article Meta Header */}
        <header className="flex flex-col gap-4 mb-8">
          <span className="font-technical text-xs text-brass uppercase tracking-widest block font-medium">
            JOURNAL LOG • {article.category}
          </span>
          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl text-chalk leading-tight font-normal">
            {article.title}
          </h1>
          
          <div className="flex flex-wrap items-center gap-6 mt-4 pt-6 border-t border-pine/50">
            <div className="flex items-center gap-2 text-mist text-xs">
              <User size={14} className="text-brass" />
              <span>By {article.author} ({article.authorRole})</span>
            </div>
            <div className="flex items-center gap-2 text-mist text-xs">
              <Clock size={14} className="text-brass" />
              <span>{article.date} • {article.readTime}</span>
            </div>
          </div>
        </header>

        {/* Full-width Cover Image */}
        <div className="relative w-full h-[350px] md:h-[500px] overflow-hidden plywood-edge mb-12">
          <Image
            src={article.image}
            alt={article.title}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Article Editorial Body */}
        <div className="font-sans text-[15px] sm:text-[16px] text-parchment font-light leading-relaxed flex flex-col gap-6 max-w-3xl mx-auto">
          
          <p className="font-display text-xl sm:text-2xl text-chalk font-medium uppercase tracking-wide border-l-4 border-brass pl-6 my-4 leading-relaxed">
            {article.intro}
          </p>

          {/* First paragraphs */}
          <p>{article.bodyParagraphs[0]}</p>
          <p>{article.bodyParagraphs[1]}</p>

          {/* Recessed Quote block */}
          <QuoteBlock
            quote={article.pullQuote}
            author={article.pullQuoteAuthor}
            role={article.category}
          />

          {/* Remaining paragraph */}
          <p>{article.bodyParagraphs[2]}</p>

          {/* Technical Specs box if available */}
          {article.specs && (
            <div className="bg-pine/20 border border-sage/30 p-6 md:p-8 plywood-edge my-8">
              <span className="font-technical text-[10px] text-brass uppercase tracking-widest block mb-4">
                SYSTEM CALIBRATION INDEX
              </span>
              <div className="flex flex-col gap-3 font-technical text-xs">
                {article.specs.map((spec) => (
                  <div key={spec.label} className="flex justify-between py-2 border-b border-pine last:border-0">
                    <span className="text-mist uppercase">{spec.label}</span>
                    <span className="text-chalk">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Footer Navigation Box */}
        <div className="mt-20 border-t border-pine pt-12 text-center max-w-xl mx-auto">
          <span className="font-technical text-[10px] text-brass tracking-widest uppercase block mb-3">
            INTERESTED IN SYSTEM COMMISSIONS?
          </span>
          <p className="font-sans text-[13px] text-mist font-light leading-relaxed mb-6">
            We configure dual MultiPlus power setups and suspension lifts for all commissions. Let our workshop engineer your custom blueprint today.
          </p>
          <Link
            href="/configure"
            className="px-6 py-3 bg-brass text-obsidian font-sans text-xs font-semibold uppercase tracking-[0.15em] hover:bg-chalk transition-colors inline-block clickable"
          >
            START DESIGN WIZARD
          </Link>
        </div>

      </article>
    </div>
  );
}
