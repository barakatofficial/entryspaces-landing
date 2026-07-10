"use client";

import { motion } from "motion/react";
import { useIsMobile } from "@/hooks/useIsMobile";

const ease: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

const problems = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
        <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    title: "You feel like you have nothing to put on a CV",
    description: "You have worked, helped out, cared for someone, organised things, or picked up small responsibilities — but none of it feels like proper CV material.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
    title: "Generic CV builders leave you staring at an empty template",
    description: "They ask you to write polished bullet points before you've even figured out how to describe your experience.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.63 3.4 2 2 0 0 1 3.6 1.21h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.96a16 16 0 0 0 6.06 6.06l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
    title: "Applications disappear into the void",
    description: "You send CVs into big portals, get no reply, and never reach the person actually making the decision.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
        <rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 21V9" />
      </svg>
    ),
    title: "You are told you need experience to get experience",
    description: "That trap hits first-job seekers, career changers, and people returning to work especially hard.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: "Small, real experience gets dismissed",
    description: "Weekend shifts, family business help, caring, side projects, club roles, and odd jobs all count — but most tools do nothing useful with them.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" />
      </svg>
    ),
    title: "You do not want to lie just to look employable",
    description: "Most people want help framing the truth better, not inventing titles, employers, or numbers that are not real.",
  },
];

const ProblemSection = () => {
  const isMobile = useIsMobile();

  return (
    <section style={{ background: "var(--bg-primary)", paddingTop: "32px" }}>
      <div className="mx-auto px-2 md:px-2" style={{ maxWidth: "1380px" }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease }}
          style={{ background: "var(--bg-card)", border: "1px solid var(--border)", overflow: "hidden" }}
        >
          {/* Header */}
          <div style={{
            padding: isMobile ? "28px 20px" : "40px 48px",
            borderBottom: "1px solid var(--border)",
            display: "flex",
            flexDirection: "column",
            gap: isMobile ? "28px" : "140px",
          }}>
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", border: "1px solid var(--border)", borderRadius: "999px", padding: "5px 14px", backgroundColor: "var(--bg-chip)" }}>
                <span style={{ fontSize: "12px", fontWeight: 500, color: "var(--text-muted)" }}>The Problem</span>
              </div>
            </div>

            <div style={{
              display: "flex",
              flexDirection: isMobile ? "column" : "row",
              alignItems: isMobile ? "flex-start" : "flex-end",
              justifyContent: "space-between",
              gap: isMobile ? "16px" : "40px",
            }}>
              <h2 style={{
                margin: 0,
                fontSize: isMobile ? "30px" : "52px",
                fontWeight: 700,
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
                color: "var(--text-heading)",
                maxWidth: "520px",
              }}>
                Job hunting feels stacked
                <span style={{ color: "rgba(245,247,250,0.34)" }}> against you.</span>
              </h2>

              <p style={{
                margin: 0,
                fontSize: isMobile ? "14px" : "18px",
                lineHeight: 1.65,
                color: "var(--text-body)",
                fontWeight: 400,
                maxWidth: isMobile ? "100%" : "440px",
                textAlign: isMobile ? "left" : "right",
                flexShrink: 0,
              }}>
                Entryspaces is built for the people most job tools underserve: no-CV users, early-career applicants, career changers, and practical workers applying into silence.
              </p>
            </div>
          </div>

          {/* Problem grid */}
          <div style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr 1fr",
            borderRight: "1px solid var(--border)",
            borderBottom: "1px solid var(--border)",
          }}>
            {problems.map((item, i) => (
              <div key={i} style={{
                borderLeft: "1px solid var(--border)",
                borderTop: "1px solid var(--border)",
                padding: isMobile ? "24px 20px" : "36px 40px",
                display: "flex",
                flexDirection: "column",
              }}>
                <div style={{ color: "var(--text-heading)", marginBottom: "20px" }}>{item.icon}</div>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <h3 style={{ margin: 0, fontSize: isMobile ? "15px" : "16px", fontWeight: 600, lineHeight: 1.25, letterSpacing: "-0.015em", color: "var(--text-heading)" }}>
                    {item.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: "13px", lineHeight: 1.65, color: "var(--text-body)" }}>
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProblemSection;
