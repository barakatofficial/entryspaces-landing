"use client";

import { motion } from "motion/react";
import { useIsMobile } from "@/hooks/useIsMobile";
import { APP_SIGN_IN_URL, APP_SIGN_UP_URL } from "@/lib/links";

const ease: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

export default function CTARevealSection() {
  const isMobile = useIsMobile();
  return (
    <section style={{ background: "var(--bg-primary)", padding: "32px 0" }}>
      <div className="mx-auto px-2" style={{ maxWidth: 1380 }}>
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5, ease }} style={{ position: "relative", overflow: "hidden", padding: isMobile ? "62px 20px" : "100px 48px", textAlign: "center", background: "var(--bg-elevated)", boxShadow: "0 0 0 1px rgba(255,255,255,0.08)" }}>
          <div className="cta-grid" aria-hidden="true" />
          <div style={{ position: "relative", zIndex: 1 }}>
            <span style={{ fontSize: 17, fontWeight: 750, letterSpacing: 0, color: "var(--text-heading)" }}>ENTRYSPACES</span>
            <h2 style={{ margin: "40px auto 20px", maxWidth: 760, fontSize: isMobile ? 36 : 62, fontWeight: 700, lineHeight: 1.05, letterSpacing: 0, color: "var(--text-heading)", textWrap: "balance" }}>Get your Report. Follow your Protocol.</h2>
            <p style={{ margin: "0 auto 34px", maxWidth: 570, fontSize: isMobile ? 14 : 17, lineHeight: 1.7, color: "var(--text-body)", textWrap: "pretty" }}>Build your Profile once. Get a Report benchmarked against thousands of CVs and cover letters, and a Protocol built around it.</p>
            <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", justifyContent: "center", gap: 10 }}><a href={APP_SIGN_UP_URL} className="shine-btn" style={{ minHeight: 46, display: "inline-flex", alignItems: "center", justifyContent: "center", padding: "13px 26px", borderRadius: 8, background: "var(--btn-primary)", color: "#fff", textDecoration: "none", fontSize: 14, fontWeight: 600 }}>Build my profile</a><a href={APP_SIGN_IN_URL} className="shine-btn-secondary" style={{ minHeight: 46, display: "inline-flex", alignItems: "center", justifyContent: "center", padding: "13px 26px", borderRadius: 8, background: "var(--bg-chip)", color: "var(--text-heading)", boxShadow: "0 0 0 1px rgba(255,255,255,0.08)", textDecoration: "none", fontSize: 14, fontWeight: 500 }}>Sign in</a></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
