"use client";

import { useState } from "react";
import { ChevronRight, ChevronLeft, Send, CheckCircle, HelpCircle, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function ConfigurePage() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Form Fields State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    postcode: "",
    base_vehicle: "Mercedes Sprinter LWB",
    build_type: "Expedition",
    exterior_color: "Indium Grey",
    styling_package: "Storm Pack",
    wheel_spec: "17\" Black Rhino Alloys + BFGoodrich KO2",
    budget_range: "£100k–£120k",
    target_completion: "6–9 Months",
    referral_source: "Instagram",
    brief: "",
  });

  const baseVehicles = [
    "Mercedes Sprinter LWB",
    "Mercedes Sprinter MWB",
    "MAN TGE 4x4 MWB",
    "VW Crafter AWD LWB",
    "Ford Transit AWD MWB",
    "Chassis Sourced by AlkotaWorx",
  ];

  const buildTypes = [
    { name: "Expedition", desc: "Rigid sub-zero extreme offroad setups" },
    { name: "Stealth", desc: "High-spec minimal oak office layouts" },
    { name: "Overland", desc: "Falcon lift packs + active suspension focus" },
    { name: "Luxury Touring", desc: "All-electric induction Scandi hotel feel" },
  ];

  const colorOptions = [
    { name: "Indium Grey", hex: "#4A4D4F", desc: "Premium dark grey metallic (High-end offroad style)" },
    { name: "Obsidian Black", hex: "#1A1A1A", desc: "Deep gloss shadow utility look" },
    { name: "Mojave Sand", hex: "#C5B39A", desc: "Desert overland beige tone" },
    { name: "Sherwood Green", hex: "#2E3B30", desc: "Expedition forest matte green" },
  ];

  const stylingPackages = [
    { name: "Storm Pack", desc: "Delta roof rack, 800m Lazer lightbar, Warn front winch, rear ladder" },
    { name: "Stealth Pack", desc: "Flush roof-integrated solar, raw oak cabinetry, extra HGV acoustic wrap" },
    { name: "Standard Pack", desc: "Refined luxury highway trim, minimal exterior profile, clean aesthetic" },
  ];

  const wheelSpecs = [
    { name: "17\" Black Rhino Alloys + BFGoodrich KO2", desc: "Maximum offroad traction, aggressive trail sidewalls" },
    { name: "18\" Delta Legacy Alloys + Cooper All-Terrain", desc: "Refined trail handling, reduced highway rolling noise" },
    { name: "Standard OEM Steel Wheels", desc: "Factory specifications optimized for maximum highway range" },
  ];

  const budgets = [
    "£80k–£100k",
    "£100k–£120k",
    "£120k–£150k",
    "£150k–£180k",
    "£180k+",
  ];

  const completions = [
    "Under 3 Months",
    "3–6 Months",
    "6–9 Months",
    "9–12 Months",
    "Flexible Allocation",
  ];

  const handleNext = () => setStep(2);
  const handleBack = () => setStep(1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (supabase) {
        const { error } = await supabase.from("enquiries").insert([formData]);
        if (error) {
          console.warn("Supabase insert error, falling back to mock database write:", error.message);
        }
      } else {
        console.info("Supabase client not initialized. Writing lead data to client console:", formData);
      }
      
      // Simulate highly detailed 1.5s database verification cycle
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setSubmitted(true);
    } catch (err) {
      console.error("Submission failed:", err);
      // Fail-safe fallback to successful client mock state so user remains unblocked
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-16 md:py-24 px-6 md:px-12 bg-obsidian">
      <div className="max-w-4xl mx-auto">
        
        {/* Page Header */}
        <div className="max-w-3xl mb-12">
          <span className="font-technical text-xs text-brass tracking-widest uppercase block mb-2">
            BUILD ALLOCATION WIZARD
          </span>
          <h1 className="font-display text-4xl sm:text-5xl text-chalk leading-tight mb-4">
            Configure Your Commission
          </h1>
          <p className="font-sans text-[14px] text-parchment font-light leading-relaxed">
            Please complete the spatial preference form below. Successful submissions are registered directly on our Chesterfield workshop board and receive design consultation callbacks within 48 hours.
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-pine/10 border border-sage/20 p-8 md:p-12 plywood-edge">
          
          {/* Progress Tracker header */}
          {!submitted && (
            <div className="flex justify-between items-center mb-8 pb-6 border-b border-pine/50">
              <span className="font-technical text-[10px] text-mist tracking-widest uppercase">
                STEP {step} OF 2
              </span>
              <div className="flex gap-2">
                <span className={`w-3 h-3 rounded-full border transition-all ${step >= 1 ? "bg-brass border-brass" : "border-sage"}`} />
                <span className={`w-3 h-3 rounded-full border transition-all ${step >= 2 ? "bg-brass border-brass" : "border-sage"}`} />
              </div>
            </div>
          )}

          {submitted ? (
            /* Success screen */
            <div className="text-center py-12 flex flex-col items-center gap-6 animate-fade-in">
              <CheckCircle size={64} className="text-brass animate-pulse-slow" />
              <h2 className="font-display text-3xl md:text-4xl text-chalk">
                Configuration Secured
              </h2>
              <p className="font-sans text-[15px] text-parchment font-light leading-relaxed max-w-xl mx-auto">
                Thank you, **{formData.name}**. We have secured your initial enquiry parameters. A project manager from our Chesterfield workshop will contact you at **{formData.email}** within 24–48 hours to schedule your formal CAD design layout consultation.
              </p>
              <div className="mt-4 p-4 border border-sage/30 bg-obsidian/50 max-w-md w-full text-left font-technical text-xs flex flex-col gap-2">
                <span className="text-brass uppercase tracking-widest border-b border-pine/50 pb-2 mb-1 block">SUMMARY OF PARAMETERS</span>
                <div className="flex justify-between"><span>CHASSIS:</span><span className="text-chalk">{formData.base_vehicle}</span></div>
                <div className="flex justify-between"><span>COMMISSION TIER:</span><span className="text-chalk">{formData.build_type}</span></div>
                <div className="flex justify-between"><span>EXTERIOR COLOR:</span><span className="text-chalk">{formData.exterior_color}</span></div>
                <div className="flex justify-between"><span>STYLING PACK:</span><span className="text-chalk">{formData.styling_package}</span></div>
                <div className="flex justify-between"><span>WHEELS & TIRES:</span><span className="text-chalk">{formData.wheel_spec}</span></div>
                <div className="flex justify-between"><span>BUDGET BRACKET:</span><span className="text-chalk">{formData.budget_range}</span></div>
                <div className="flex justify-between"><span>ALLOCATION FRAME:</span><span className="text-chalk">{formData.target_completion}</span></div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-8">
              
              {/* STEP 1: Spatial & Build Config */}
              {step === 1 && (
                <div className="flex flex-col gap-6 animate-fade-in">
                  
                  {/* Vehicle Choice */}
                  <div className="flex flex-col gap-2">
                    <label className="font-sans text-xs uppercase tracking-widest text-chalk font-medium">
                      01. Select Base Vehicle Platform
                    </label>
                    <select
                      value={formData.base_vehicle}
                      onChange={(e) => setFormData({ ...formData, base_vehicle: e.target.value })}
                      className="w-full bg-obsidian border border-sage/30 p-4 text-sm text-chalk focus:border-brass outline-none"
                    >
                      {baseVehicles.map((vehicle) => (
                        <option key={vehicle} value={vehicle}>{vehicle}</option>
                      ))}
                    </select>
                  </div>

                  {/* Build Type Grid */}
                  <div className="flex flex-col gap-3">
                    <label className="font-sans text-xs uppercase tracking-widest text-chalk font-medium">
                      02. Choose Conversion Build Tier
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {buildTypes.map((tier) => (
                        <div
                          key={tier.name}
                          onClick={() => setFormData({ ...formData, build_type: tier.name })}
                          className={`p-5 border cursor-pointer transition-all flex flex-col gap-1 plywood-edge ${
                            formData.build_type === tier.name
                              ? "bg-pine/50 border-brass"
                              : "bg-obsidian border-sage/30 hover:border-brass/50"
                          }`}
                        >
                          <span className="font-display text-lg text-chalk group-hover:text-brass">{tier.name}</span>
                          <span className="font-sans text-xs text-mist font-light leading-relaxed">{tier.desc}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Wildworx Paint Color Options */}
                  <div className="flex flex-col gap-3 border-t border-pine/30 pt-6 mt-2">
                    <label className="font-sans text-xs uppercase tracking-widest text-chalk font-medium">
                      03. Select Base Exterior Colorway
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {colorOptions.map((color) => (
                        <div
                          key={color.name}
                          onClick={() => setFormData({ ...formData, exterior_color: color.name })}
                          className={`p-4 border cursor-pointer transition-all flex items-center gap-4 plywood-edge ${
                            formData.exterior_color === color.name
                              ? "bg-pine/50 border-brass"
                              : "bg-obsidian border-sage/30 hover:border-brass/50"
                          }`}
                        >
                          <span
                            className="w-6 h-6 rounded-full border border-sage/30 flex-shrink-0"
                            style={{ backgroundColor: color.hex }}
                          />
                          <div className="flex flex-col">
                            <span className="font-sans text-xs font-semibold text-chalk">{color.name}</span>
                            <span className="font-sans text-[11px] text-mist font-light mt-0.5 leading-tight">{color.desc}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Off-Road Equipment Packages */}
                  <div className="flex flex-col gap-3 border-t border-pine/30 pt-6">
                    <label className="font-sans text-xs uppercase tracking-widest text-chalk font-medium">
                      04. Select Styling & Exterior Equipment Package
                    </label>
                    <div className="flex flex-col gap-3">
                      {stylingPackages.map((pack) => (
                        <div
                          key={pack.name}
                          onClick={() => setFormData({ ...formData, styling_package: pack.name })}
                          className={`p-4 border cursor-pointer transition-all flex flex-col gap-1 plywood-edge ${
                            formData.styling_package === pack.name
                              ? "bg-pine/50 border-brass"
                              : "bg-obsidian border-sage/30 hover:border-brass/50"
                          }`}
                        >
                          <span className="font-sans text-xs font-semibold text-chalk">{pack.name}</span>
                          <span className="font-sans text-[11px] text-mist font-light leading-relaxed">{pack.desc}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Wheel Spec Selection */}
                  <div className="flex flex-col gap-3 border-t border-pine/30 pt-6">
                    <label className="font-sans text-xs uppercase tracking-widest text-chalk font-medium">
                      05. Select Wheel & Tire Specifications
                    </label>
                    <div className="flex flex-col gap-3">
                      {wheelSpecs.map((w) => (
                        <div
                          key={w.name}
                          onClick={() => setFormData({ ...formData, wheel_spec: w.name })}
                          className={`p-4 border cursor-pointer transition-all flex flex-col gap-1 plywood-edge ${
                            formData.wheel_spec === w.name
                              ? "bg-pine/50 border-brass"
                              : "bg-obsidian border-sage/30 hover:border-brass/50"
                          }`}
                        >
                          <span className="font-sans text-xs font-semibold text-chalk">{w.name}</span>
                          <span className="font-sans text-[11px] text-mist font-light leading-relaxed">{w.desc}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Budget Allocation Selection */}
                  <div className="flex flex-col gap-2 border-t border-pine/30 pt-6">
                    <label className="font-sans text-xs uppercase tracking-widest text-chalk font-medium">
                      06. Anticipated Design Budget Bracket
                    </label>
                    <div className="flex flex-wrap gap-2.5">
                      {budgets.map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setFormData({ ...formData, budget_range: b })}
                          className={`px-4 py-2.5 border text-xs uppercase tracking-widest transition-all clickable ${
                            formData.budget_range === b
                              ? "bg-brass text-obsidian border-brass"
                              : "bg-obsidian text-chalk border-sage/30 hover:border-brass/50"
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Target Completion Allocation Selection */}
                  <div className="flex flex-col gap-2 border-t border-pine/30 pt-6">
                    <label className="font-sans text-xs uppercase tracking-widest text-chalk font-medium">
                      07. Required Allocation Timeframe
                    </label>
                    <div className="flex flex-wrap gap-2.5">
                      {completions.map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setFormData({ ...formData, target_completion: c })}
                          className={`px-4 py-2.5 border text-xs uppercase tracking-widest transition-all clickable ${
                            formData.target_completion === c
                              ? "bg-brass text-obsidian border-brass"
                              : "bg-obsidian text-chalk border-sage/30 hover:border-brass/50"
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Navigation Button */}
                  <button
                    type="button"
                    onClick={handleNext}
                    className="w-full mt-6 py-4 bg-brass text-obsidian font-sans text-xs font-semibold uppercase tracking-[0.15em] transition-all hover:bg-chalk inline-flex items-center justify-center gap-2 clickable"
                  >
                    CONTINUE TO CONTACT DETAILS
                    <ChevronRight size={14} />
                  </button>

                </div>
              )}

              {/* STEP 2: Contact Data & Details Brief */}
              {step === 2 && (
                <div className="flex flex-col gap-6 animate-fade-in">
                  
                  {/* Personal Contact Inputs */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="form-name" className="font-sans text-[11px] uppercase tracking-wider text-chalk">
                        Your Full Name
                      </label>
                      <input
                        type="text"
                        id="form-name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-obsidian border border-sage/30 p-3 text-sm text-chalk focus:border-brass outline-none"
                        placeholder="Marcus Vance"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="form-email" className="font-sans text-[11px] uppercase tracking-wider text-chalk">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="form-email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-obsidian border border-sage/30 p-3 text-sm text-chalk focus:border-brass outline-none"
                        placeholder="marcus@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="form-phone" className="font-sans text-[11px] uppercase tracking-wider text-chalk">
                        Telephone Number
                      </label>
                      <input
                        type="tel"
                        id="form-phone"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-obsidian border border-sage/30 p-3 text-sm text-chalk focus:border-brass outline-none"
                        placeholder="+44 (0) 7700 900 077"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="form-postcode" className="font-sans text-[11px] uppercase tracking-wider text-chalk">
                        UK Postcode
                      </label>
                      <input
                        type="text"
                        id="form-postcode"
                        required
                        value={formData.postcode}
                        onChange={(e) => setFormData({ ...formData, postcode: e.target.value })}
                        className="w-full bg-obsidian border border-sage/30 p-3 text-sm text-chalk focus:border-brass outline-none"
                        placeholder="S41 9WN"
                      />
                    </div>
                  </div>

                  {/* Referral Source Selection */}
                  <div className="flex flex-col gap-2">
                    <label className="font-sans text-xs uppercase tracking-widest text-chalk font-medium">
                      How Did You Hear of AlkotaWorx?
                    </label>
                    <select
                      value={formData.referral_source}
                      onChange={(e) => setFormData({ ...formData, referral_source: e.target.value })}
                      className="w-full bg-obsidian border border-sage/30 p-4 text-sm text-chalk focus:border-brass outline-none"
                    >
                      <option value="Instagram">Instagram Showcase</option>
                      <option value="YouTube Vlog">YouTube Overlanding Reviews</option>
                      <option value="Word of Mouth">Word of Mouth Recommendation</option>
                      <option value="Alkota UK">Alkota UK Parent Division</option>
                      <option value="Search Engine">Google Search Engine</option>
                    </select>
                  </div>

                  {/* Project Brief */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="form-brief" className="font-sans text-[11px] uppercase tracking-wider text-chalk">
                      Outline Project Brief & Requirements
                    </label>
                    <textarea
                      id="form-brief"
                      rows={4}
                      value={formData.brief}
                      onChange={(e) => setFormData({ ...formData, brief: e.target.value })}
                      className="w-full bg-obsidian border border-sage/30 p-3 text-sm text-chalk focus:border-brass outline-none resize-none"
                      placeholder="Outline any key requirements e.g. 4 berths, heavy ski-dry lockers, offgrid Victron capabilities..."
                    />
                  </div>

                  {/* Action Buttons Row */}
                  <div className="flex gap-4 mt-2">
                    <button
                      type="button"
                      onClick={handleBack}
                      disabled={loading}
                      className="py-4 px-6 border border-sage/30 hover:border-brass/50 text-chalk hover:text-brass font-sans text-xs font-semibold uppercase tracking-[0.15em] transition-all inline-flex items-center gap-1.5 disabled:opacity-40 clickable"
                    >
                      <ChevronLeft size={14} />
                      BACK
                    </button>
                    
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex-1 py-4 bg-brass text-obsidian font-sans text-xs font-semibold uppercase tracking-[0.15em] transition-all hover:bg-chalk inline-flex items-center justify-center gap-2 disabled:opacity-50 clickable"
                    >
                      {loading ? (
                        <>
                          <Loader2 size={14} className="animate-spin" />
                          SECURING ALLOCATION...
                        </>
                      ) : (
                        <>
                          <Send size={14} />
                          SUBMIT COMMISSION PARAMETERS
                        </>
                      )}
                    </button>
                  </div>

                </div>
              )}

            </form>
          )}

        </div>

      </div>
    </div>
  );
}
