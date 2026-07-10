"use client";

import { motion } from "motion/react";
import { useIsMobile } from "@/hooks/useIsMobile";

const ease: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

const userCards = [
  {
    title: "First job seekers",
    body: "For people who have done more than they realise, but do not know how to turn it into a strong CV.",
  },
  {
    title: "Career changers",
    body: "For people moving sideways or starting again who need their existing experience reframed properly.",
  },
  {
    title: "Returning to work",
    body: "For people rebuilding confidence after time away and needing help making their story land clearly.",
  },
  {
    title: "Frontline roles",
    body: "Retail, hospitality, care, warehouse, trades, salons, and other roles where direct outreach matters.",
  },
  {
    title: "Office roles",
    body: "Support, admin, marketing, operations, and early-career white-collar roles that need sharper positioning.",
  },
  {
    title: "No-CV users",
    body: "For people starting from almost nothing on paper, not people polishing a nearly-finished draft.",
  },
];

const stats = [
  {
    metric: "5",
    unit: "Channels",
    title: "To reach real employers.",
    desc: "Walk-ins, live applications, managers, recruiters, and referrals.",
  },
  {
    metric: "1",
    unit: "Profile",
    title: "That powers everything.",
    desc: "CVs, cover letters, outreach, and interview prep all reuse the same factual base.",
  },
  {
    metric: "0",
    unit: "Fabricated claims",
    title: "In the process.",
    desc: "The product helps you frame the truth better. It does not invent it.",
  },
];

const TestimonialsSection = () => {
  const isMobile = useIsMobile();

  return (
    <section id="who-its-for" style={{ background: "var(--bg-primary)", paddingTop: "32px" }}>
      <div className="mx-auto px-2 md:px-2" style={{ maxWidth: "1380px" }}>
        <div
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              borderBottom: "1px solid var(--border)",
              padding: isMobile ? "28px 20px" : "40px 48px",
              display: "flex",
              flexDirection: "column",
              gap: isMobile ? "28px" : "140px",
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease }}
              style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", flexWrap: "wrap" }}
            >
              <span style={{ fontSize: "18px", fontWeight: 700, letterSpacing: "-0.03em", color: "var(--text-heading)" }}>ENTRYSPACES</span>
              <div style={{ display: "inline-flex", alignItems: "center", border: "1px solid var(--border)", borderRadius: "999px", padding: "6px 12px", background: "var(--bg-chip)" }}>
                <span style={{ fontSize: "12px", fontWeight: 500, color: "var(--text-body)" }}>UK-first job search workspace</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease, delay: 0.08 }}
              style={{
                display: "flex",
                flexDirection: isMobile ? "column" : "row",
                alignItems: isMobile ? "flex-start" : "flex-end",
                justifyContent: "space-between",
                gap: isMobile ? "16px" : "40px",
              }}
            >
              <h2
                style={{
                  margin: 0,
                  fontSize: isMobile ? "30px" : "52px",
                  fontWeight: 700,
                  lineHeight: 1.1,
                  letterSpacing: "-0.03em",
                }}
              >
                <span style={{ color: "var(--text-heading)" }}>Built for the people</span>
                <br />
                <span style={{ color: "rgba(245,247,250,0.34)" }}>job platforms usually underserve.</span>
              </h2>
              <p
                style={{
                  margin: 0,
                  fontSize: isMobile ? "14px" : "18px",
                  lineHeight: 1.65,
                  color: "var(--text-body)",
                  fontWeight: 400,
                  maxWidth: isMobile ? "100%" : "500px",
                  textAlign: isMobile ? "left" : "right",
                  flexShrink: 0,
                }}
              >
                Entryspaces is not aimed at polished candidates with a tidy LinkedIn and a neatly packaged story already done for them.
              </p>
            </motion.div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: isMobile ? "column" : "row",
              borderBottom: "1px solid var(--border)",
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease }}
              style={{
                width: isMobile ? "100%" : "50%",
                padding: isMobile ? "32px 20px" : "64px 56px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                borderRight: isMobile ? "none" : "1px solid var(--border)",
                borderBottom: isMobile ? "1px solid var(--border)" : "none",
                gap: "28px",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                <div style={{ display: "inline-flex", alignItems: "center", border: "1px solid rgba(94,106,210,0.2)", borderRadius: "999px", padding: "5px 12px", background: "rgba(94,106,210,0.05)", width: "fit-content" }}>
                  <span style={{ fontSize: "12px", fontWeight: 600, color: "#5e6ad2" }}>Truthful by design</span>
                </div>
                <p
                  style={{
                    margin: 0,
                    fontSize: isMobile ? "18px" : "22px",
                    lineHeight: 1.55,
                    color: "var(--text-heading)",
                    fontWeight: 500,
                    letterSpacing: "-0.01em",
                  }}
                >
                  Entryspaces helps people tell a stronger version of the truth. It does not ask them to inflate, invent, or pretend they have a background they do not have.
                </p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <div style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-heading)" }}>That matters for trust.</div>
                <div style={{ fontSize: "13px", color: "var(--text-body)", lineHeight: 1.6 }}>
                  People need help seeing value in what they have already done, then getting it in front of the right person.
                </div>
              </div>
            </motion.div>

            <div
              style={{
                width: isMobile ? "100%" : "50%",
                backgroundColor: "var(--bg-elevated)",
                padding: isMobile ? "20px" : "32px",
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: isMobile ? "12px" : "16px",
              }}
            >
              {userCards.map((card, i) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, ease, delay: i * 0.06 }}
                  style={{
                    background: "var(--bg-card)",
                    border: "1px solid var(--border)",
                    borderRadius: "10px",
                    padding: isMobile ? "14px" : "20px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                  }}
                >
                  <div style={{ fontSize: isMobile ? "12px" : "13px", fontWeight: 600, color: "var(--text-heading)" }}>{card.title}</div>
                  <p style={{ margin: 0, fontSize: isMobile ? "11px" : "12px", lineHeight: 1.65, color: "var(--text-body)" }}>
                    {card.body}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row" }}>
            {stats.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease, delay: i * 0.1 }}
                style={{
                  flex: 1,
                  borderLeft: !isMobile && i === 0 ? "none" : "1px solid var(--border)",
                  borderTop: isMobile && i > 0 ? "1px solid var(--border)" : "none",
                  padding: isMobile ? "28px 20px" : "48px 40px",
                  display: "flex",
                  flexDirection: isMobile ? "row" : "column",
                  alignItems: isMobile ? "center" : "flex-start",
                  justifyContent: isMobile ? "space-between" : "flex-start",
                  gap: isMobile ? "16px" : "40px",
                }}
              >
                <div style={{ display: "flex", alignItems: "baseline", gap: "4px" }}>
                  <span style={{ fontSize: isMobile ? "32px" : "40px", fontWeight: 500, color: "var(--text-heading)", lineHeight: 1, letterSpacing: "-0.02em" }}>{s.metric}</span>
                  <span style={{ fontSize: "14px", fontWeight: 500, color: "var(--text-muted)" }}>{s.unit}</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "4px", textAlign: isMobile ? "right" : "left" }}>
                  <h3 style={{ margin: 0, fontSize: "15px", fontWeight: 600, color: "var(--text-heading)", letterSpacing: "-0.01em" }}>{s.title}</h3>
                  <p style={{ margin: 0, fontSize: "13px", lineHeight: 1.6, color: "var(--text-body)" }}>{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
