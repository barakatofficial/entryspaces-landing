"use client";

import { motion } from "motion/react";
import { useIsMobile } from "@/hooks/useIsMobile";

const ease: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

const journeys = [
  { stage: "Starting out", title: "Turn early experience into evidence", body: "Make projects, responsibilities and informal work count." },
  { stage: "Moving forward", title: "Position yourself for the next step", body: "Reuse proven experience without rebuilding your profile." },
  { stage: "Changing direction", title: "Make transferable experience relevant", body: "See what supports the move and which gaps matter most." },
  { stage: "Returning", title: "Build a practical route back", body: "Rebuild recent evidence and carry it into each application." },
];

export default function BlogSection() {
  const isMobile = useIsMobile();
  return (
    <section id="who-its-for" style={{ background: "var(--bg-primary)", paddingTop: 32 }}>
      <div className="mx-auto px-2" style={{ maxWidth: 1380 }}>
        <div style={{ background: "var(--bg-card)", boxShadow: "0 0 0 1px rgba(255,255,255,0.08)", overflow: "hidden" }}>
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5, ease }} style={{ padding: isMobile ? "28px 20px" : "40px 48px", borderBottom: "1px solid var(--border)", display: "flex", flexDirection: "column", gap: isMobile ? 28 : 100 }}>
            <span className="section-label">Who Entryspaces helps</span>
            <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", alignItems: isMobile ? "flex-start" : "flex-end", justifyContent: "space-between", gap: isMobile ? 16 : 40 }}>
              <h2 style={{ margin: 0, maxWidth: 620, fontSize: isMobile ? 31 : 52, fontWeight: 700, lineHeight: 1.08, letterSpacing: 0, color: "var(--text-heading)", textWrap: "balance" }}>Built for where you are now.</h2>
              <p style={{ margin: 0, maxWidth: 460, fontSize: isMobile ? 14 : 17, lineHeight: 1.68, color: "var(--text-body)", textAlign: isMobile ? "left" : "right", textWrap: "pretty" }}>Starting out, moving forward, changing direction or returning.</p>
            </div>
          </motion.div>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 1, background: "var(--border)" }}>
            {journeys.map((journey, index) => (
              <motion.div key={journey.stage} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.42, ease, delay: index * 0.05 }} style={{ background: "var(--bg-card)", padding: isMobile ? "28px 20px" : "42px 44px" }}>
                <span style={{ display: "block", marginBottom: 28, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--btn-primary)" }}>{journey.stage}</span>
                <h3 style={{ margin: "0 0 12px", maxWidth: 470, fontSize: isMobile ? 20 : 24, lineHeight: 1.25, fontWeight: 600, letterSpacing: 0, color: "var(--text-heading)", textWrap: "balance" }}>{journey.title}</h3>
                <p style={{ margin: 0, maxWidth: 500, fontSize: 13, lineHeight: 1.7, color: "var(--text-body)", textWrap: "pretty" }}>{journey.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
