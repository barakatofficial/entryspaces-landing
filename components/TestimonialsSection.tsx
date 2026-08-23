"use client";

import { motion } from "motion/react";
import { useIsMobile } from "@/hooks/useIsMobile";

const ease: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

const promises = [
  { title: "Your facts stay yours", body: "We never change employers, dates, qualifications or numbers." },
  { title: "Suggestions require confirmation", body: "Stronger wording never becomes fact until you approve it." },
  { title: "Gaps stay visible", body: "Good presentation never hides work that still needs doing." },
];

export default function TestimonialsSection() {
  const isMobile = useIsMobile();
  return (
    <section id="truth" style={{ background: "var(--bg-primary)", paddingTop: 32 }}>
      <div className="mx-auto px-2" style={{ maxWidth: 1380 }}>
        <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.52, ease }} style={{ background: "var(--bg-card)", boxShadow: "0 0 0 1px rgba(255,255,255,0.08)", overflow: "hidden" }}>
          <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row" }}>
            <div style={{ width: isMobile ? "100%" : "56%", padding: isMobile ? "44px 20px" : "76px 64px", borderRight: isMobile ? "none" : "1px solid var(--border)", borderBottom: isMobile ? "1px solid var(--border)" : "none", background: "var(--bg-elevated)" }}>
              <span className="section-label">Our truth promise</span>
              <h2 style={{ margin: isMobile ? "40px 0 22px" : "78px 0 24px", maxWidth: 660, fontSize: isMobile ? 34 : 58, fontWeight: 700, lineHeight: 1.07, letterSpacing: 0, color: "var(--text-heading)", textWrap: "balance" }}>Your experience. <span style={{ color: "var(--text-muted)" }}>Better presented.</span></h2>
              <p style={{ margin: 0, maxWidth: 570, fontSize: isMobile ? 15 : 18, lineHeight: 1.7, color: "var(--text-body)", textWrap: "pretty" }}>Clearer wording without invented facts or hidden gaps.</p>
            </div>
            <div style={{ width: isMobile ? "100%" : "44%", display: "flex", flexDirection: "column" }}>
              {promises.map((promise, index) => (
                <div key={promise.title} style={{ flex: 1, padding: isMobile ? "28px 20px" : "38px 42px", borderTop: index ? "1px solid var(--border)" : "none", display: "grid", gridTemplateColumns: "34px 1fr", gap: 16, alignContent: "center" }}>
                  <span style={{ display: "grid", placeItems: "center", width: 30, height: 30, borderRadius: 8, color: "var(--text-body)", background: "var(--bg-chip)", boxShadow: "0 0 0 1px var(--border)", fontSize: 13 }}>✓</span>
                  <div><h3 style={{ margin: "0 0 8px", fontSize: 16, fontWeight: 600, color: "var(--text-heading)", letterSpacing: 0 }}>{promise.title}</h3><p style={{ margin: 0, fontSize: 13, lineHeight: 1.65, color: "var(--text-body)", textWrap: "pretty" }}>{promise.body}</p></div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
