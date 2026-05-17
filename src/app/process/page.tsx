"use client";

import { useState } from "react";
import { ArrowRight, Download, HelpCircle, FileText, CheckCircle2 } from "lucide-react";
import ProcessTimeline from "@/components/ui/ProcessTimeline";

export default function ProcessPage() {
  const [downloadSubmitted, setDownloadSubmitted] = useState(false);
  const [downloadForm, setDownloadForm] = useState({ name: "", email: "" });
  
  // State for active FAQ panel
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const faqs = [
    {
      q: "How long does a typical custom build take?",
      a: "A standard, expedition-grade conversion requires 18 to 22 weeks of workshop time from the moment the chassis enters our Chesterfield bay. Design and component specification stages take place 4 to 6 weeks prior to this.",
    },
    {
      q: "Can AlkotaWorx source the base chassis for me?",
      a: "Yes. We work closely with Mercedes-Benz, Ford, and VW commercial networks and can source chassis (including factory AWD and 4x4 options) with competitive commercial discounts.",
    },
    {
      q: "Can I supply my own second-hand base van?",
      a: "Yes, provided the vehicle meets our mechanical payload parameters. We require vehicles to be less than 4 years old, have under 60,000 miles, and pass our multi-point chassis integrity scan.",
    },
    {
      q: "What is the typical total cost of a conversion?",
      a: "Bespoke custom conversions range from £80,000 to £180,000 depending on system specifications (Victron banks, heating matrices, offroad suspension). The average client investment is £120,000 + the base vehicle.",
    },
  ];

  const handleDownloadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (downloadForm.name && downloadForm.email) {
      setDownloadSubmitted(true);
    }
  };

  const toggleFaq = (idx: number) => {
    setActiveFaq(activeFaq === idx ? null : idx);
  };

  return (
    <div className="py-16 md:py-24 px-6 md:px-12 bg-obsidian">
      <div className="max-w-7xl mx-auto">
        
        {/* Page Header */}
        <div className="max-w-3xl mb-20">
          <span className="font-technical text-xs text-brass tracking-widest uppercase block mb-2">
            ENGINEERING WORKFLOW
          </span>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-chalk leading-tight mb-4">
            The Craft of Coachbuilding
          </h1>
          <p className="font-sans text-[15px] sm:text-[17px] text-parchment font-light leading-relaxed">
            Our workshop follows a rigorous, document-controlled 4-stage process. From the initial spatial CAD calculations to the final high-pressure leak testing, we prioritize restraint, precision, and longevity in every detail.
          </p>
        </div>

        {/* Extended 4-Stage Timeline Showcase */}
        <div className="mb-24 md:mb-32">
          <div className="mb-12 border-b border-pine pb-4">
            <span className="font-technical text-xs text-brass tracking-widest uppercase">
              WORKSHOP STEPS SHOWCASE
            </span>
          </div>
          <ProcessTimeline />
        </div>

        {/* Mid-Page Callout & Lead-Capture Spec Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24 md:mb-32 bg-[#0e1611] border border-sage/20 p-8 md:p-16 plywood-edge items-center">
          
          <div className="lg:col-span-6 flex flex-col gap-6">
            <span className="font-technical text-xs text-brass tracking-widest uppercase inline-flex items-center gap-1">
              <FileText size={14} />
              DOWNLOAD SPEC CHECKLIST
            </span>
            <h2 className="font-display text-3xl md:text-4xl text-chalk leading-tight">
              Detailed Systems Spec Guide
            </h2>
            <p className="font-sans text-[14px] text-parchment font-light leading-relaxed">
              Secure our 18-page comprehensive specifications checklist. Ideal for analyzing battery capacities, spatial layouts, plumbing options, and winter heating loads.
            </p>
            <ul className="space-y-2 font-sans text-xs text-mist">
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-brass" /> Full Victron wiring schematics</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-brass" /> Insulative R-value comparison matrices</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-brass" /> Weight distribution calculation guides</li>
            </ul>
          </div>

          <div className="lg:col-span-6 bg-obsidian border border-sage/20 p-8 plywood-edge">
            {!downloadSubmitted ? (
              <form onSubmit={handleDownloadSubmit} className="flex flex-col gap-4">
                <span className="font-technical text-[10px] text-mist tracking-widest uppercase">
                  ENTER CONTACT TO ACCESS FILE
                </span>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="font-sans text-[11px] uppercase tracking-wider text-chalk">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={downloadForm.name}
                    onChange={(e) => setDownloadForm({ ...downloadForm, name: e.target.value })}
                    className="w-full bg-pine/20 border border-sage/30 p-3 text-sm text-chalk focus:border-brass outline-none"
                    placeholder="Marcus Vance"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="font-sans text-[11px] uppercase tracking-wider text-chalk">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={downloadForm.email}
                    onChange={(e) => setDownloadForm({ ...downloadForm, email: e.target.value })}
                    className="w-full bg-pine/20 border border-sage/30 p-3 text-sm text-chalk focus:border-brass outline-none"
                    placeholder="marcus@example.com"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full mt-2 py-4 bg-brass text-obsidian font-sans text-xs font-semibold uppercase tracking-[0.15em] transition-all hover:bg-chalk inline-flex items-center justify-center gap-2 clickable"
                >
                  <Download size={14} />
                  DOWNLOAD SYSTEMS GUIDE
                </button>
              </form>
            ) : (
              <div className="text-center py-8 flex flex-col items-center gap-4 animate-fade-in">
                <CheckCircle2 size={48} className="text-brass animate-pulse-slow" />
                <h4 className="font-display text-2xl text-chalk">File Unlocked</h4>
                <p className="font-sans text-xs text-mist max-w-sm leading-relaxed mb-2">
                  Thank you, {downloadForm.name}. Your specifications checklist is now available. Click below to download.
                </p>
                <a
                  href="#"
                  onClick={(e) => { e.preventDefault(); alert("Mock download initiated."); }}
                  className="px-8 py-3 bg-brass text-obsidian font-sans text-xs font-semibold uppercase tracking-[0.15em] hover:bg-chalk transition-all inline-flex items-center gap-2 clickable"
                >
                  <Download size={14} />
                  ALKOTA_SPEC_SHEET.PDF
                </a>
              </div>
            )}
          </div>

        </div>

        {/* Interactive FAQ Section */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="font-technical text-xs text-brass tracking-widest uppercase block mb-2">
              COMMON QUESTIONS
            </span>
            <h2 className="font-display text-3xl md:text-4xl text-chalk">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="flex flex-col border-t border-pine">
            {faqs.map((faq, idx) => (
              <div key={idx} className="border-b border-pine py-5">
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between text-left group clickable"
                >
                  <span className="font-display text-lg md:text-xl text-chalk group-hover:text-brass transition-colors flex items-center gap-3">
                    <HelpCircle size={18} className="text-brass/40" />
                    {faq.q}
                  </span>
                  <span className="font-technical text-lg text-brass ml-4">
                    {activeFaq === idx ? "—" : "+"}
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    activeFaq === idx ? "max-h-[200px] mt-4 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="font-sans text-[14px] text-parchment font-light leading-relaxed pl-7">
                    {faq.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
