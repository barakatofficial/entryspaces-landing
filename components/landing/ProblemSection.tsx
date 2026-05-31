"use client";

import { motion } from "motion/react";

const ease: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

const problems = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    title: "Chasing attendance registers",
    description:
      "Teachers submit late or on paper. You spend time tracking down who marked what after every class.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
    title: "Chasing payments over WhatsApp",
    description:
      "No system means manually messaging every parent with an outstanding balance, then following up when they don't respond.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.63 3.4 2 2 0 0 1 3.6 1.21h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.96a16 16 0 0 0 6.06 6.06l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
    title: "Parents calling for balance updates",
    description:
      "Without a parent portal, every question about fees or attendance becomes a call or message you have to answer.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18M9 21V9" />
      </svg>
    ),
    title: "Updating records across spreadsheets",
    description:
      "Every student change means editing multiple files in multiple places. Data falls out of sync. Mistakes get buried.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: "No visibility across teachers",
    description:
      "You can't see who taught what, which classes ran, or who attended. Not unless someone tells you directly.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
        <polyline points="17 6 23 6 23 12" />
      </svg>
    ),
    title: "Families leaving without warning",
    description:
      "Poor communication hides problems until a parent sends a withdrawal email. By then it's too late to fix.",
  },
];

const ProblemSection = () => {
  return (
    <section style={{ background: "#f7f5f2", paddingTop: "32px" }}>
      <div className="mx-auto px-2 md:px-2" style={{ maxWidth: "1380px" }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease }}
          style={{
            background: "#ffffff",
            border: "1px solid #e8e8e8",
            overflow: "hidden",
          }}
        >
          {/* ── Header ── */}
          <div
            style={{
              padding: "40px 48px",
              borderBottom: "1px solid #e8e8e8",
              display: "flex",
              flexDirection: "column",
              gap: "140px",
            }}
          >
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  border: "1px solid #e8e8e8",
                  borderRadius: "999px",
                  padding: "5px 14px",
                  backgroundColor: "#fbf9f7",
                }}
              >
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: 500,
                    color: "rgba(0,0,0,0.45)",
                  }}
                >
                  The Problem
                </span>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "space-between",
                gap: "40px",
              }}
            >
              <h2
                style={{
                  margin: 0,
                  fontSize: "52px",
                  fontWeight: 700,
                  lineHeight: 1.1,
                  letterSpacing: "-0.03em",
                  color: "#0d0d0d",
                  maxWidth: "520px",
                }}
              >
                Manual admin.{" "}
                <span style={{ color: "rgba(13,13,13,0.3)" }}>
                  Every single day.
                </span>
              </h2>

              <p
                style={{
                  margin: 0,
                  fontSize: "18px",
                  lineHeight: 1.65,
                  color: "rgba(0,0,0,0.5)",
                  fontWeight: 400,
                  maxWidth: "440px",
                  textAlign: "right",
                  flexShrink: 0,
                  paddingTop: "6px",
                }}
              >
                Most centres lose 3+ hours a day to work that should run itself. Here are the tasks that are quietly eating your week.
              </p>
            </div>
          </div>

          {/* ── Problem grid ── */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              borderRight: "1px solid #e8e8e8",
              borderBottom: "1px solid #e8e8e8",
            }}
          >
            {problems.map((item, i) => (
              <div
                key={i}
                style={{
                  borderLeft: "1px solid #e8e8e8",
                  borderTop: "1px solid #e8e8e8",
                  padding: "36px 40px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0",
                }}
              >
                {/* Icon */}
                <div
                  style={{
                    color: "#0d0d0d",
                    marginBottom: "24px",
                  }}
                >
                  {item.icon}
                </div>

                {/* Title + description */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                  }}
                >
                  <h3
                    style={{
                      margin: 0,
                      fontSize: "16px",
                      fontWeight: 600,
                      lineHeight: 1.25,
                      letterSpacing: "-0.015em",
                      color: "#0d0d0d",
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "13px",
                      lineHeight: 1.65,
                      color: "rgba(0,0,0,0.5)",
                    }}
                  >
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
