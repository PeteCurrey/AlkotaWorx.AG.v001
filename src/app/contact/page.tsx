"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Calendar, Clock, Send, CheckCircle2, Loader2 } from "lucide-react";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "Commission Question",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate highly realistic 1.2s workshop server dispatch
    await new Promise((resolve) => setTimeout(resolve, 1200));

    setSubmitted(true);
    setLoading(false);
  };

  return (
    <div className="py-16 md:py-24 px-6 md:px-12 bg-obsidian">
      <div className="max-w-7xl mx-auto">
        
        {/* Page Header */}
        <div className="max-w-3xl mb-16 md:mb-20">
          <span className="font-technical text-xs text-brass tracking-widest uppercase block mb-2">
            STAY IN CONTACT
          </span>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-chalk leading-tight mb-4">
            Workshop Appointments
          </h1>
          <p className="font-sans text-[15px] sm:text-[17px] text-parchment font-light leading-relaxed">
            Visits to our Chesterfield coachbuilding workshop are scheduled exclusively by appointment. Complete the form below to secure a scheduling call, or call our offices directly.
          </p>
        </div>

        {/* Contact Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Column 1: Details & Workshop Info (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            
            {/* Address Card */}
            <div className="bg-pine/10 border border-sage/20 p-8 plywood-edge flex gap-4">
              <MapPin className="text-brass w-6 h-6 flex-shrink-0 mt-1" />
              <div className="flex flex-col gap-2 font-sans">
                <span className="font-technical text-[10px] text-mist tracking-widest uppercase">
                  WORKSHOP COORDINATES
                </span>
                <span className="font-display text-xl text-chalk leading-none mt-1">Alkota UK Workshop</span>
                <p className="text-[14px] text-parchment font-light leading-relaxed mt-1">
                  Chesterfield Road, Chesterfield<br />
                  Derbyshire, S41 9WN, United Kingdom
                </p>
              </div>
            </div>

            {/* Direct Channels */}
            <div className="bg-pine/10 border border-sage/20 p-8 plywood-edge flex flex-col gap-6">
              <span className="font-technical text-[10px] text-mist tracking-widest uppercase border-b border-pine/50 pb-2 block">
                DIRECT COMMUNICATIVE CHANNELS
              </span>
              
              <div className="flex items-center gap-4">
                <Mail className="text-brass w-5 h-5 flex-shrink-0" />
                <div className="flex flex-col">
                  <span className="font-technical text-[9px] text-mist uppercase">General Enquiries</span>
                  <a href="mailto:enquiries@alkotaworx.com" className="font-technical text-sm text-chalk hover:text-brass transition-colors clickable">
                    enquiries@alkotaworx.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Phone className="text-brass w-5 h-5 flex-shrink-0" />
                <div className="flex flex-col">
                  <span className="font-technical text-[9px] text-mist uppercase">Office Line</span>
                  <a href="tel:+441246000000" className="font-technical text-sm text-chalk hover:text-brass transition-colors clickable">
                    +44 (0) 1246 000 000
                  </a>
                </div>
              </div>
            </div>

            {/* Visit Guidelines Notice */}
            <div className="bg-pine/5 border border-dashed border-sage/30 p-8 flex gap-4">
              <Calendar className="text-brass w-6 h-6 flex-shrink-0 mt-1 animate-pulse-slow" />
              <div className="flex flex-col font-sans">
                <span className="font-technical text-[10px] text-mist tracking-widest uppercase">
                  VISIT ARRANGEMENT GUIDELINE
                </span>
                <p className="text-xs text-parchment font-light leading-relaxed mt-2">
                  To ensure client privacy and safety on the workshop floor during CNC milling and welding runs, we do not support unscheduled public walk-ins. Access is strictly limited to pre-scheduled build allocations.
                </p>
              </div>
            </div>

          </div>

          {/* Column 2: Inquiry Form Panel (7 cols) */}
          <div className="lg:col-span-7 bg-pine/10 border border-sage/20 p-8 md:p-12 plywood-edge">
            {submitted ? (
              <div className="text-center py-12 flex flex-col items-center gap-6 animate-fade-in">
                <CheckCircle2 size={56} className="text-brass animate-pulse-slow" />
                <h3 className="font-display text-2xl md:text-3xl text-chalk">
                  Inquiry Sent Successfully
                </h3>
                <p className="font-sans text-xs md:text-sm text-parchment font-light leading-relaxed max-w-md mx-auto">
                  Thank you, **{form.name}**. We have dispatched your question to our Chesterfield systems bay. We will get in touch shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <span className="font-technical text-[10px] text-mist tracking-widest uppercase border-b border-pine/50 pb-2 block">
                  SUBMIT DIRECT MESSAGE BRIEF
                </span>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-name" className="font-sans text-[11px] uppercase tracking-wider text-chalk">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-obsidian border border-sage/30 p-3 text-sm text-chalk focus:border-brass outline-none"
                      placeholder="Marcus Vance"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-email" className="font-sans text-[11px] uppercase tracking-wider text-chalk">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="contact-email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-obsidian border border-sage/30 p-3 text-sm text-chalk focus:border-brass outline-none"
                      placeholder="marcus@example.com"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-subject" className="font-sans text-[11px] uppercase tracking-wider text-chalk">
                    Subject Matter
                  </label>
                  <select
                    id="contact-subject"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full bg-obsidian border border-sage/30 p-3 text-sm text-chalk focus:border-brass outline-none"
                  >
                    <option value="Commission Question">General Commission Enquiry</option>
                    <option value="Technical Specs Inquiry">Technical Systems Specification</option>
                    <option value="Chesterfield Visit Schedule">Workshop Visit Appointment Request</option>
                    <option value="Media/Journal Enquiries">Media & Journalism Contact</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-message" className="font-sans text-[11px] uppercase tracking-wider text-chalk">
                    Message Body
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-obsidian border border-sage/30 p-3 text-sm text-chalk focus:border-brass outline-none resize-none"
                    placeholder="Enter your inquiry or request details here..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-brass text-obsidian font-sans text-xs font-semibold uppercase tracking-[0.15em] transition-all hover:bg-chalk inline-flex items-center justify-center gap-2 disabled:opacity-50 clickable"
                >
                  {loading ? (
                    <>
                      <Loader2 size={14} className="animate-spin" />
                      DISPATCHING MESSAGE...
                    </>
                  ) : (
                    <>
                      <Send size={14} />
                      SEND DIRECT MESSAGE
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
