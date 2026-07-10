"use client";

import { motion } from "motion/react";
import { useIsMobile } from "@/hooks/useIsMobile";

const ease: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

const GRAIN_URL = `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`;

const CTARevealSection = () => {
  const isMobile = useIsMobile();

  return (
    <section style={{ background: "var(--bg-primary)", paddingTop: "32px" }}>
      <div className="mx-auto px-2 md:px-2" style={{ maxWidth: "1380px" }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5, ease }}
          style={{ background: "var(--bg-card)", border: "1px solid var(--border)", overflow: "hidden" }}
        >
          {/* Top: logo + CTA */}
          <div style={{
            padding: isMobile ? "56px 24px 48px" : "88px 48px 72px",
            display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center",
            borderBottom: "1px solid var(--border)",
          }}>
            <div style={{ marginBottom: isMobile ? "32px" : "56px" }}>
              <span style={{ fontSize: "22px", fontWeight: 700, letterSpacing: "-0.03em", color: "var(--text-heading)" }}>ENTRYSPACES</span>
            </div>

            <h2 style={{
              margin: "0 0 20px",
              fontSize: isMobile ? "36px" : "60px",
              fontWeight: 700, lineHeight: 1.05, letterSpacing: "-0.035em",
              maxWidth: isMobile ? "100%" : "620px",
            }}>
              <span style={{ color: "var(--text-heading)" }}>You do not need a</span>
              <br />
              <span style={{ color: "rgba(245,247,250,0.34)" }}>perfect CV to start.</span>
            </h2>

            <p style={{
              margin: "0 0 40px",
              fontSize: isMobile ? "14px" : "16px",
              lineHeight: 1.65, color: "var(--text-body)", fontWeight: 400,
              maxWidth: isMobile ? "100%" : "420px",
            }}>
              Start with what is true. Let Entryspaces shape it into stronger materials and a smarter path to the people who hire.
            </p>

            <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", gap: "10px", marginBottom: "20px", width: isMobile ? "100%" : "auto" }}>
              <a
                href="/contact"
                className="shine-btn"
                style={{
                  display: "inline-flex", alignItems: "center", justifyContent: "center",
                  padding: "14px 28px", backgroundColor: "#5e6ad2", color: "var(--bg-card)",
                  fontSize: "13px", fontWeight: 500, textDecoration: "none",
                  borderRadius: "8px", width: isMobile ? "100%" : "auto",
                }}
              >
                Get started free
              </a>
              <a
                href="/contact"
                className="shine-btn-secondary"
                style={{
                  display: "inline-flex", alignItems: "center", justifyContent: "center",
                  padding: "14px 28px", backgroundColor: "var(--bg-chip)", color: "var(--text-heading)",
                  fontSize: "13px", fontWeight: 500, textDecoration: "none",
                  border: "1px solid var(--border)",
                  borderRadius: "8px", width: isMobile ? "100%" : "auto",
                }}
              >
                Contact us
              </a>
            </div>

            <p style={{ margin: 0, fontSize: "12px", color: "var(--text-muted)", fontWeight: 400 }}>
              Built for UK job-seekers
            </p>
          </div>

          {/* Bottom: dashboard screenshot */}
          <div style={{ position: "relative", overflow: "hidden", height: isMobile ? "280px" : "680px" }}>
            <div style={{ position: "absolute", inset: "-20px", backgroundImage: "url(/bg-v1.jpeg)", backgroundSize: "cover", backgroundPosition: "center", filter: "blur(10px)", transform: "scale(1.08)" }} />
            <div style={{ position: "absolute", inset: 0, backgroundImage: GRAIN_URL, backgroundRepeat: "repeat", backgroundSize: "200px 200px", opacity: 0.07, pointerEvents: "none", zIndex: 1 }} />
            <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(0,0,0,0.2)", pointerEvents: "none", zIndex: 1 }} />
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "140px", background: "linear-gradient(to bottom, transparent, var(--text-body))", zIndex: 3, pointerEvents: "none" }} />
            <div style={{ position: "relative", zIndex: 2, display: "flex", justifyContent: "center", padding: isMobile ? "24px 16px 0" : "48px 64px 0" }}>
              <img
                src="/dashbaord-v1.png"
                alt="Entryspaces workspace"
                style={{ width: "100%", maxWidth: "1280px", height: "auto", display: "block", borderRadius: "8px 8px 0 0", boxShadow: "0 -4px 48px var(--text-muted), 0 32px 64px rgba(0,0,0,0.3)" }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTARevealSection;
