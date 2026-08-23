"use client";

import { motion } from "motion/react";
import { useIsMobile } from "@/hooks/useIsMobile";
import { APP_SIGN_UP_URL } from "@/lib/links";

const ease: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

const featureCols = [
  { title: "One career profile", desc: "Keep your experience and evidence in one place." },
  { title: "Your Report", desc: "Benchmarked against thousands of CVs and the research behind what actually works." },
  { title: "Practical next steps", desc: "Know what to work on and why it matters." },
  { title: "Connected applications", desc: "Keep each vacancy, document and follow-up together." },
];

function FeatureStrip({ isMobile }: { isMobile: boolean }) {
  return (
    <div style={{ borderTop: "1px solid var(--border)" }}>
      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(4, 1fr)" }}>
        {featureCols.map((col, index) => (
          <div
            key={col.title}
            style={{
              padding: isMobile ? "22px 18px" : "32px 28px",
              borderLeft: isMobile ? (index % 2 ? "1px solid var(--border)" : "none") : index ? "1px solid var(--border)" : "none",
              borderTop: isMobile && index >= 2 ? "1px solid var(--border)" : "none",
              background: "var(--bg-card)",
            }}
          >
            <span style={{ display: "block", width: 7, height: 7, marginBottom: isMobile ? 16 : 24, borderRadius: "50%", background: index === 0 ? "#88d89c" : "var(--text-muted)" }} />
            <h3 style={{ margin: "0 0 6px", fontSize: isMobile ? 14 : 17, fontWeight: 600, color: "var(--text-heading)", letterSpacing: 0 }}>{col.title}</h3>
            <p style={{ margin: 0, fontSize: isMobile ? 12 : 13, lineHeight: 1.55, color: "var(--text-body)", textWrap: "pretty" }}>{col.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  const isMobile = useIsMobile();

  return (
    <section style={{ background: "var(--bg-primary)", paddingTop: 60 }}>
      <div className="mx-auto px-2" style={{ maxWidth: 1380 }}>
        <div style={{ paddingTop: isMobile ? 66 : 120, overflow: "hidden", background: "var(--bg-card)", border: "1px solid var(--border)", borderTop: "none" }}>
          <div className="px-5 md:px-0" style={{ textAlign: "center" }}>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease }} style={{ display: "flex", justifyContent: "center", marginBottom: 24 }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "7px 13px", borderRadius: 999, background: "var(--bg-chip)", boxShadow: "0 0 0 1px rgba(255,255,255,0.08)", fontSize: 12, color: "var(--text-body)" }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#88d89c" }} />
                One profile for every role
              </span>
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease, delay: 0.08 }} style={{ maxWidth: 850, margin: "0 auto 18px", fontSize: isMobile ? 36 : 68, fontWeight: 650, lineHeight: 1.04, letterSpacing: 0, color: "var(--text-heading)", textWrap: "balance" }}>
              Plan your career. <span style={{ color: "var(--text-muted)" }}>Apply with clarity.</span>
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease, delay: 0.16 }} style={{ maxWidth: 620, margin: "0 auto 30px", fontSize: isMobile ? 15 : 17, lineHeight: 1.65, color: "var(--text-body)", textWrap: "pretty" }}>
              Turn your real experience into one Profile, get a Report on exactly where you stand, and follow a Protocol built around it.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease, delay: 0.24 }} className="flex flex-col sm:flex-row justify-center" style={{ gap: 10 }}>
              <a href={APP_SIGN_UP_URL} className="shine-btn" style={{ minHeight: 44, display: "inline-flex", alignItems: "center", justifyContent: "center", padding: "12px 24px", borderRadius: 8, background: "var(--btn-primary)", color: "#fff", fontSize: 14, fontWeight: 600, textDecoration: "none" }}>Build my profile</a>
              <a href="#how-it-works" className="shine-btn-secondary" style={{ minHeight: 44, display: "inline-flex", alignItems: "center", justifyContent: "center", padding: "12px 24px", borderRadius: 8, background: "var(--bg-elevated)", color: "var(--text-heading)", boxShadow: "0 0 0 1px rgba(255,255,255,0.08)", fontSize: 14, fontWeight: 500, textDecoration: "none" }}>See how it works</a>
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease, delay: 0.34 }} style={{ marginTop: isMobile ? 38 : 52 }}>
            <div className="hero-product-stage">
              <div className="hero-product-glow" />
              <div className="hero-product-frame">
                <div className="product-preview">
                  <img src="/protocol.png" alt="Entryspaces Protocol workspace" style={{ width: "100%", display: "block" }} />
                </div>
              </div>
            </div>
          </motion.div>

          <FeatureStrip isMobile={isMobile} />
        </div>
      </div>
    </section>
  );
}
