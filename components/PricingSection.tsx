"use client";

import React from "react";
import { motion } from "motion/react";
import { useIsMobile } from "@/hooks/useIsMobile";

const ease: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

const Check = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#5e6ad2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
    <path d="M20 6L9 17l-5-5" />
  </svg>
);

const X = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round" style={{ flexShrink: 0 }}>
    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const Star = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="#5e6ad2">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

const FeatureItem = ({ label, included }: { label: string; included: boolean }) => (
  <div style={{ display: "flex", alignItems: "center", gap: "10px", opacity: included ? 1 : 0.45 }}>
    {included ? <Check /> : <X />}
    <span style={{ fontSize: "13px", color: "var(--text-body)", lineHeight: 1.5 }}>{label}</span>
  </div>
);

const FeatureGroup = ({ title, items }: { title: string; items: { label: string; included: boolean }[] }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
    <span style={{ fontSize: "12px", fontWeight: 600, color: "var(--text-heading)", letterSpacing: "0.01em" }}>{title}</span>
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      {items.map((item) => <FeatureItem key={item.label} label={item.label} included={item.included} />)}
    </div>
  </div>
);

const plans = [
  {
    name: "Free",
    headline: "Start properly.",
    desc: "Build your profile, explore the workflow, and start reaching out without paying upfront.",
    monthlyPrice: "£0",
    originalMonthlyPrice: null as string | null,
    foundersDiscount: false,
    ctaStyle: "muted" as const,
    features: [
      {
        title: "Build Your Base",
        items: [
          { label: "Career profile workspace", included: true },
          { label: "Guided onboarding for no-CV users", included: true },
          { label: "Experience, education, skills, and projects", included: true },
          { label: "Explore outreach channels", included: true },
          { label: "AI-tailored CV and cover letter generation", included: false },
        ],
      },
      {
        title: "Reach Out",
        items: [
          { label: "Walk-in and employer discovery", included: true },
          { label: "Live openings and role targeting", included: true },
          { label: "Referral prompts", included: true },
          { label: "Editable outreach drafts", included: true },
          { label: "Interview prep", included: false },
          { label: "PDF export", included: false },
        ],
      },
      {
        title: "Best For",
        items: [
          { label: "Testing the workflow before upgrading", included: true },
          { label: "Building your factual profile properly", included: true },
          { label: "First-time users who want to get moving", included: true },
        ],
      },
    ],
  },
  {
    name: "Pro",
    headline: "Stand out properly.",
    desc: "Unlock the strongest AI-generated materials, interview prep, PDF export, and unlimited role work.",
    monthlyPrice: "£12",
    originalMonthlyPrice: null as string | null,
    foundersDiscount: false,
    ctaStyle: "dark" as const,
    features: [
      {
        title: "Materials",
        items: [
          { label: "AI-tailored CV generation", included: true },
          { label: "AI-tailored cover letters", included: true },
          { label: "Readiness diagnostic and action plan", included: true },
          { label: "PDF export", included: true },
          { label: "Unlimited roles", included: true },
        ],
      },
      {
        title: "Outreach & Interviews",
        items: [
          { label: "Hiring manager and recruiter discovery", included: true },
          { label: "Interview prep per role", included: true },
          { label: "Research and message drafting", included: true },
          { label: "Everything in Free", included: true },
          { label: "Manual sending only, by design", included: true },
          { label: "No fabricated facts or numbers", included: true },
        ],
      },
      {
        title: "Best For",
        items: [
          { label: "Active job-seekers applying right now", included: true },
          { label: "Career changers and returners", included: true },
          { label: "People who want stronger materials and sharper outreach", included: true },
        ],
      },
    ],
  },
];

const featureCards: { icon: React.ReactNode; title: string; desc: string; badge?: string }[] = [
  { icon: (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>), title: "Career Profile", desc: "Build a factual base once and reuse it across roles." },
  { icon: (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></svg>), title: "Tailored CVs", desc: "Generate a cleaner, stronger CV grounded in real experience." },
  { icon: (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg>), title: "Cover Letters", desc: "Generate role-aware supporting letters without generic filler." },
  { icon: (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>), title: "Readiness Score", desc: "See your current score and the highest-leverage next step." },
  { icon: (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 11l18-5v12L3 13v-2z" /><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" /></svg>), title: "Walk-In Outreach", desc: "Find local employers and reach them directly for practical roles." },
  { icon: (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M16 8a6 6 0 1 0 0 8" /><circle cx="17" cy="7" r="3" /><circle cx="7" cy="17" r="3" /></svg>), title: "Managers & Recruiters", desc: "Identify the real people involved in hiring where possible." },
  { icon: (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M8 6h13" /><path d="M8 12h13" /><path d="M8 18h13" /><path d="M3 6h.01" /><path d="M3 12h.01" /><path d="M3 18h.01" /></svg>), title: "Live Roles", desc: "Pull in openings alongside your outreach workflow." },
  { icon: (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M8 10h.01" /><path d="M12 10h.01" /><path d="M16 10h.01" /><path d="M21 16a2 2 0 0 1-2 2H7l-4 4V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>), title: "Outreach Drafts", desc: "Generate editable messages you can send manually with confidence." },
  { icon: (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" /></svg>), title: "Truthfulness Guardrails", desc: "Every suggestion is designed to help you confirm facts, not fake them.", badge: "Core" },
  { icon: (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 6v6l4 2" /><circle cx="12" cy="12" r="10" /></svg>), title: "Interview Prep", desc: "Turn a CV submission into a better conversation if you get the call." },
  { icon: (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="5" y="2" width="14" height="20" rx="2" /><line x1="12" y1="18" x2="12.01" y2="18" /></svg>), title: "Voice Input", desc: "Planned support for speaking your experience instead of typing it all out.", badge: "Roadmap" },
];

const tickerItems = ["First Jobs", "Career Change", "Return To Work", "Retail", "Hospitality", "Care", "Warehouse", "Office Support"];

const BottomTicker = ({ isMobile }: { isMobile: boolean }) => {
  const doubled = [...tickerItems, ...tickerItems];
  return (
    <div style={{ display: "flex", borderTop: "1px solid var(--border)" }}>
      {!isMobile && (
        <div style={{ flexShrink: 0, width: "220px", padding: "28px 32px", borderRight: "1px solid var(--border)", display: "flex", alignItems: "center" }}>
          <span style={{ fontSize: "12px", color: "var(--text-muted)", fontWeight: 400, lineHeight: 1.5 }}>Built around real hiring paths.</span>
        </div>
      )}
      <div style={{ flex: 1, overflow: "hidden", display: "flex", alignItems: "center", padding: "20px 0", maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)", WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)" }}>
        <div style={{ display: "flex", gap: "40px", alignItems: "center", animation: "ticker-scroll 24s linear infinite", whiteSpace: "nowrap" }}>
          {doubled.map((name, i) => (
            <span key={i} style={{ fontSize: "11px", fontWeight: 500, color: "rgba(245,247,250,0.28)", letterSpacing: "0.08em", textTransform: "uppercase", flexShrink: 0 }}>{name}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

const PricingSection = () => {
  const isMobile = useIsMobile();

  return (
    <section id="pricing" style={{ background: "var(--bg-primary)", paddingTop: "32px" }}>
      <style>{`@keyframes ticker-scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } } @keyframes scroll-up { from { transform: translateY(0); } to { transform: translateY(-50%); } }`}</style>
      <div className="mx-auto px-2 md:px-2" style={{ maxWidth: "1380px" }}>
        <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", overflow: "hidden" }}>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, ease }}
            style={{ padding: isMobile ? "28px 20px" : "40px 48px", borderBottom: "1px solid var(--border)", display: "flex", flexDirection: "column", gap: isMobile ? "28px" : "140px" }}
          >
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", border: "1px solid var(--border)", borderRadius: "999px", padding: "5px 14px", backgroundColor: "var(--bg-chip)" }}>
                <span style={{ fontSize: "12px", fontWeight: 500, color: "var(--text-muted)" }}>Pricing</span>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", alignItems: isMobile ? "flex-start" : "flex-end", justifyContent: "space-between", gap: isMobile ? "20px" : "40px" }}>
              <h2 style={{ margin: 0, fontSize: isMobile ? "30px" : "52px", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.03em", maxWidth: "620px" }}>
                <span style={{ color: "var(--text-heading)" }}>Simple pricing.</span>
                <br />
                <span style={{ color: "rgba(245,247,250,0.34)" }}>Start free. Upgrade when you're active.</span>
              </h2>
              <p style={{ margin: 0, fontSize: "14px", lineHeight: 1.65, color: "var(--text-body)", maxWidth: isMobile ? "100%" : "360px", textAlign: isMobile ? "left" : "right" }}>
                Free gives you the core workspace. Pro unlocks the strongest generated materials and unlimited role work.
              </p>
            </div>
          </motion.div>

          {/* Pricing cards */}
          <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", borderBottom: "1px solid var(--border)" }}>
            {plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, ease, delay: i * 0.1 }}
                style={{
                  width: isMobile ? "100%" : "33.333%",
                  borderLeft: !isMobile && i === 0 ? "none" : !isMobile ? "1px solid var(--border)" : "none",
                  borderTop: isMobile && i > 0 ? "1px solid var(--border)" : "none",
                  padding: isMobile ? "28px 20px" : "40px 48px",
                  display: "flex", flexDirection: "column", gap: "28px",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                      <div style={{ display: "inline-flex", alignItems: "center", border: "1px solid var(--border)", borderRadius: "999px", padding: "4px 12px", backgroundColor: "var(--bg-chip)" }}>
                        <span style={{ fontSize: "11px", fontWeight: 500, color: "var(--text-body)" }}>{plan.name}</span>
                      </div>
                    </div>
                    <h3 style={{ margin: 0, fontSize: "26px", fontWeight: 700, letterSpacing: "-0.025em", color: "var(--text-heading)", lineHeight: 1.1 }}>{plan.headline}</h3>
                    <p style={{ margin: 0, fontSize: "13px", color: "var(--text-body)", lineHeight: 1.6 }}>{plan.desc}</p>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <div style={{ display: "flex", alignItems: "baseline", gap: "4px" }}>
                      <span style={{ fontSize: "48px", fontWeight: 600, color: "var(--text-heading)", letterSpacing: "-0.03em", lineHeight: 1 }}>
                        {plan.monthlyPrice}
                      </span>
                      <span style={{ fontSize: "14px", color: "var(--text-muted)", fontWeight: 400 }}>/mo</span>
                    </div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    <a href="/contact" className={plan.ctaStyle === "dark" ? "shine-btn" : "shine-btn-secondary"} style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "12px 20px", borderRadius: "8px", fontSize: "13px", fontWeight: 600, textDecoration: "none", border: "1px solid var(--border)", cursor: "pointer", backgroundColor: plan.ctaStyle === "dark" ? "#5e6ad2" : "var(--bg-chip)", color: plan.ctaStyle === "dark" ? "#ffffff" : "var(--text-heading)" }}
                    >
                      {plan.name === "Free" ? "Get started free" : "Unlock Pro"}
                    </a>
                    <span style={{ fontSize: "11px", color: "var(--text-muted)", textAlign: "center" }}>
                      {plan.name === "Free" ? "No card needed to start." : "Billed monthly. Cancel anytime."}
                    </span>
                  </div>
                </div>
                <div style={{ height: "1px", backgroundColor: "var(--border)" }} />
                <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                  {plan.features.map((group) => <FeatureGroup key={group.title} title={group.title} items={group.items} />)}
                </div>
              </motion.div>
            ))}

            {/* Third column: scrolling feature cards — desktop only */}
            {!isMobile && (
              <div style={{ width: "33.333%", borderLeft: "1px solid var(--border)", backgroundColor: "var(--bg-primary)", display: "flex", flexDirection: "column" }}>
                <div style={{ padding: "28px 28px 20px" }}>
                  <p style={{ margin: 0, fontSize: "11px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-muted)" }}>Everything included</p>
                </div>
                <div style={{ flex: 1, position: "relative", minHeight: 0 }}>
                  <div style={{ position: "absolute", inset: 0, overflow: "hidden", maskImage: "linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)", WebkitMaskImage: "linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "10px", padding: "0 28px", animation: "scroll-up 18s linear infinite" }}>
                      {[...featureCards, ...featureCards].map((card, i) => (
                        <div key={i} style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "10px", padding: "16px 18px", display: "flex", alignItems: "flex-start", gap: "14px", flexShrink: 0 }}>
                          <div style={{ width: "32px", height: "32px", borderRadius: "8px", backgroundColor: "var(--bg-primary)", border: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-heading)", flexShrink: 0 }}>{card.icon}</div>
                          <div>
                            <div style={{ display: "flex", alignItems: "center", gap: "7px", marginBottom: "4px" }}>
                              <span style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-heading)" }}>{card.title}</span>
                              {card.badge && <span style={{ fontSize: "10px", fontWeight: 600, color: "#5e6ad2", backgroundColor: "rgba(94,106,210,0.08)", border: "1px solid rgba(94,106,210,0.22)", borderRadius: "999px", padding: "1px 7px" }}>{card.badge}</span>}
                            </div>
                            <div style={{ fontSize: "12px", color: "var(--text-body)", lineHeight: 1.55 }}>{card.desc}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div style={{ padding: "20px 28px 28px", borderTop: "1px solid var(--border)" }}>
                  <div style={{ display: "flex", gap: "2px", marginBottom: "12px" }}>
                    {[0, 1, 2, 3, 4].map((i) => <Star key={i} />)}
                  </div>
                  <p style={{ margin: "0 0 14px", fontSize: "13px", lineHeight: 1.65, color: "var(--text-heading)", fontWeight: 500 }}>
                    "Most CV tools stop after the document. Entryspaces is about getting your story strong, then getting it in front of someone who can actually hire you."
                  </p>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <div style={{ width: "32px", height: "32px", borderRadius: "50%", backgroundColor: "#E8D5FF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "9px", fontWeight: 600, color: "#15191E", flexShrink: 0 }}>PM</div>
                    <div>
                      <div style={{ fontSize: "12px", fontWeight: 600, color: "var(--text-heading)" }}>Product direction</div>
                      <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>Truthful materials and direct outreach</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Support row */}
          <div style={{ display: "flex", borderBottom: "1px solid var(--border)" }}>
            <motion.div
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, ease }}
              style={{ width: "100%", padding: isMobile ? "28px 20px" : "48px", display: "flex", flexDirection: isMobile ? "column" : "row", alignItems: isMobile ? "flex-start" : "center", justifyContent: "space-between", gap: "20px" }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div style={{ position: "relative", flexShrink: 0 }}>
                  <div style={{ width: "44px", height: "44px", borderRadius: "50%", backgroundColor: "#E8D5FF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: 600, color: "#15191E" }}>BK</div>
                  <div style={{ position: "absolute", bottom: "1px", right: "1px", width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#5e6ad2", border: "2px solid var(--bg-card)" }} />
                </div>
                <div>
                  <div style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-heading)", marginBottom: "4px" }}>Not sure if it fits your kind of role?</div>
                  <div style={{ fontSize: "13px", color: "var(--text-body)", lineHeight: 1.5 }}>Use the contact form and we can shape the next pass around your exact users.</div>
                </div>
              </div>
              <a href="/contact"
                style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", padding: "10px 20px", borderRadius: "8px", fontSize: "13px", fontWeight: 500, textDecoration: "none", border: "1px solid var(--border)", backgroundColor: "var(--bg-chip)", color: "var(--text-heading)", flexShrink: 0, transition: "opacity 0.15s ease", width: isMobile ? "100%" : "auto" }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.opacity = "0.75")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.opacity = "1")}
              >
                Contact us
              </a>
            </motion.div>
          </div>

          <BottomTicker isMobile={isMobile} />
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
