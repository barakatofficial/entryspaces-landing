"use client";

import { motion } from "motion/react";
import { useIsMobile } from "@/hooks/useIsMobile";

const ease: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

const features: {
  eyebrow: string;
  heading: string;
  muted: string;
  body: string;
  bullets: string[];
  image: string;
}[] = [
  {
    eyebrow: "Profile",
    heading: "Create one career profile.",
    muted: "Use it for every role.",
    body: "Upload a CV or answer guided questions. Entryspaces turns your confirmed experience and evidence into one reusable Profile — the foundation your Report and Protocol are built from.",
    bullets: ["Works with or without an existing CV", "Includes informal work, projects and responsibilities"],
    image: "/profile.png",
  },
  {
    eyebrow: "Report",
    heading: "Get your Report.",
    muted: "Not a guess. A benchmark.",
    body: "Entryspaces compares your Profile and your application materials against thousands of CVs and cover letters, and against research from across hiring, recruitment and career progression. It separates who you are as a candidate from how your CV and cover letter currently present that case.",
    bullets: ["Benchmarked, not guessed", "Candidate Position and Application Quality measured separately"],
    image: "/report.png",
  },
  {
    eyebrow: "Protocol",
    heading: "Turn your Report into action.",
    muted: "One useful step at a time.",
    body: "Protocol takes the priorities from your Report and schedules the next actions across your materials, evidence and search.",
    bullets: ["Generated from your Report, not a generic checklist", "Updates as your Profile, Report and applications change"],
    image: "/protocol.png",
  },
  {
    eyebrow: "Applications",
    heading: "Keep every application connected.",
    muted: "From vacancy to interview.",
    body: "Paste a public vacancy URL. Entryspaces compares it against your Profile and Report, tailors a separate application, and tracks the outcome.",
    bullets: ["Truthful CV and cover-letter tailoring", "Submission, follow-up and interview preparation"],
    image: "/opprutunities.png",
  },
];

function Bullet({ children }: { children: string }) {
  return (
    <li style={{ display: "flex", alignItems: "flex-start", gap: 11, fontSize: 13, lineHeight: 1.55, color: "var(--text-body)", textWrap: "pretty" }}>
      <span style={{ width: 18, height: 18, display: "grid", placeItems: "center", flexShrink: 0, marginTop: 1, borderRadius: "50%", background: "var(--bg-chip)", boxShadow: "0 0 0 1px rgba(255,255,255,0.1)", color: "var(--text-muted)", fontSize: 10 }}>✓</span>
      {children}
    </li>
  );
}

export default function FeaturesSection() {
  const isMobile = useIsMobile();

  return (
    <section id="how-it-works" style={{ background: "var(--bg-primary)", paddingTop: 32 }}>
      <div className="mx-auto px-2" style={{ maxWidth: 1380 }}>
        <div style={{ overflow: "hidden", background: "var(--bg-card)", boxShadow: "0 0 0 1px rgba(255,255,255,0.08)" }}>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease }}
            style={{ padding: isMobile ? "28px 20px" : "40px 48px", borderBottom: "1px solid var(--border)", display: "flex", flexDirection: "column", gap: isMobile ? 28 : 76 }}
          >
            <span className="section-label">How Entryspaces works</span>
            <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", alignItems: isMobile ? "flex-start" : "flex-end", justifyContent: "space-between", gap: isMobile ? 16 : 40 }}>
              <h2 style={{ maxWidth: 650, margin: 0, fontSize: isMobile ? 31 : 52, fontWeight: 700, lineHeight: 1.08, letterSpacing: 0, color: "var(--text-heading)", textWrap: "balance" }}>
                One profile. <span style={{ color: "var(--text-muted)" }}>A plan for every role.</span>
              </h2>
              <p style={{ maxWidth: 430, margin: 0, fontSize: isMobile ? 14 : 16, lineHeight: 1.65, color: "var(--text-body)", textAlign: isMobile ? "left" : "right", textWrap: "pretty" }}>
                Reuse confirmed experience while each application gets its own focus.
              </p>
            </div>
          </motion.div>

          {features.map((feature, index) => {
            const copyPanel = (
              <div style={{ width: isMobile ? "100%" : "50%", minHeight: isMobile ? "auto" : 500, padding: isMobile ? "36px 20px" : "64px 56px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <span style={{ marginBottom: 16, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--btn-primary)" }}>{feature.eyebrow}</span>
                <h3 style={{ maxWidth: 440, margin: "0 0 16px", fontSize: isMobile ? 25 : 34, fontWeight: 650, lineHeight: 1.12, letterSpacing: 0, color: "var(--text-heading)", textWrap: "balance" }}>
                  {feature.heading}<br />
                  <span style={{ color: "var(--text-muted)" }}>{feature.muted}</span>
                </h3>
                <p style={{ maxWidth: 430, margin: "0 0 28px", fontSize: 14, lineHeight: 1.65, color: "var(--text-body)", textWrap: "pretty" }}>{feature.body}</p>
                <ul style={{ maxWidth: 430, margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 12, listStyle: "none" }}>
                  {feature.bullets.map((bullet) => <Bullet key={bullet}>{bullet}</Bullet>)}
                </ul>
              </div>
            );

            const visualPanel = (
              <div style={{ width: isMobile ? "100%" : "50%", minHeight: isMobile ? 300 : 500, padding: isMobile ? 18 : 40, display: "flex", alignItems: "center", overflow: "hidden", background: "var(--bg-elevated)", borderLeft: !isMobile && index % 2 === 0 ? "1px solid var(--border)" : "none", borderRight: !isMobile && index % 2 !== 0 ? "1px solid var(--border)" : "none", borderTop: isMobile ? "1px solid var(--border)" : "none" }}>
                <div className="product-preview">
                  <img src={feature.image} alt={`Entryspaces ${feature.eyebrow} screen`} style={{ width: "100%", display: "block" }} />
                </div>
              </div>
            );

            return (
              <motion.div
                key={feature.eyebrow}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-70px" }}
                transition={{ duration: 0.5, ease }}
                style={{ display: "flex", alignItems: "stretch", flexDirection: isMobile ? "column" : "row", borderTop: index ? "1px solid var(--border)" : "none" }}
              >
                {isMobile || index % 2 === 0 ? <>{copyPanel}{visualPanel}</> : <>{visualPanel}{copyPanel}</>}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
