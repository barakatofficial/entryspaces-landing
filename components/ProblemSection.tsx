"use client";

import { motion } from "motion/react";
import { useIsMobile } from "@/hooks/useIsMobile";

const ease: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

const problems = [
  { number: "01", title: "Your information is scattered", description: "CVs, notes and useful evidence drift apart." },
  { number: "02", title: "Polish can hide the real gaps", description: "Document quality and role readiness aren't the same thing — a Report is built to tell them apart." },
  { number: "03", title: "Advice stops at suggestions", description: "Generic checklists rarely adapt as you progress. A Protocol does." },
  { number: "04", title: "Every vacancy starts from zero", description: "The advert, materials and follow-up live apart." },
];

export default function ProblemSection() {
  const isMobile = useIsMobile();
  return (
    <section style={{ background: "var(--bg-primary)", paddingTop: 32 }}>
      <div className="mx-auto px-2" style={{ maxWidth: 1380 }}>
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5, ease }} style={{ background: "var(--bg-card)", boxShadow: "0 0 0 1px rgba(255,255,255,0.08)", overflow: "hidden" }}>
          <div style={{ padding: isMobile ? "28px 20px" : "40px 48px", borderBottom: "1px solid var(--border)", display: "flex", flexDirection: "column", gap: isMobile ? 28 : 88 }}>
            <span className="section-label">Why it feels fragmented</span>
            <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", alignItems: isMobile ? "flex-start" : "flex-end", justifyContent: "space-between", gap: isMobile ? 16 : 40 }}>
              <h2 style={{ margin: 0, maxWidth: 700, fontSize: isMobile ? 32 : 52, fontWeight: 700, lineHeight: 1.08, letterSpacing: 0, color: "var(--text-heading)", textWrap: "balance" }}>Too many tools. <span style={{ color: "var(--text-muted)" }}>No clear next step.</span></h2>
              <p style={{ margin: 0, maxWidth: 390, fontSize: isMobile ? 14 : 16, lineHeight: 1.7, color: "var(--text-body)", textAlign: isMobile ? "left" : "right", textWrap: "pretty" }}>Your profile, plan, applications and follow-ups should work together.</p>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 1, background: "var(--border)" }}>
            {problems.map((item) => (
              <div key={item.number} style={{ padding: isMobile ? "25px 20px" : "34px 36px", background: "var(--bg-card)", display: "grid", gridTemplateColumns: "36px 1fr", gap: 16 }}>
                <span style={{ fontSize: 11, color: "var(--btn-primary)", fontWeight: 600, paddingTop: 4 }}>{item.number}</span>
                <div><h3 style={{ margin: "0 0 8px", fontSize: isMobile ? 17 : 19, fontWeight: 600, lineHeight: 1.35, letterSpacing: 0, color: "var(--text-heading)" }}>{item.title}</h3><p style={{ margin: 0, maxWidth: 460, fontSize: 13, lineHeight: 1.65, color: "var(--text-body)", textWrap: "pretty" }}>{item.description}</p></div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
