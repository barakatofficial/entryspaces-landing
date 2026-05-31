"use client";

import { motion } from "motion/react";

const ease: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

/* ── Star ── */
const Star = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="#ec6c36">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

/* ── Feature strip (4 columns with left borders) ── */
const featureCols = [
  {
    title: "Students",
    desc: "Full profiles, medical notes, enrolment records, and class history — all in one place.",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87" />
        <path d="M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
  },
  {
    title: "Teachers",
    desc: "Invite your team, assign classes, and see who taught what — without chasing anyone.",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
        <polyline points="16 11 18 13 22 9" />
      </svg>
    ),
  },
  {
    title: "Attendance",
    desc: "Teachers mark registers in seconds. You see the update live before the class ends.",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
      </svg>
    ),
  },
  {
    title: "Payments",
    desc: "Subscriptions, one-off invoices, and offline payments. Every balance tracked in one place.",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <rect x="1" y="4" width="22" height="16" rx="2" />
        <line x1="1" y1="10" x2="23" y2="10" />
      </svg>
    ),
  },
];

const FeatureStrip = () => (
  <div
    style={{
      display: "flex",
      borderTop: "1px solid #e8e8e8",
    }}
  >
    {featureCols.map((col, i) => (
      <div
        key={col.title}
        style={{
          flex: 1,
          borderLeft: i === 0 ? "none" : "1px solid #e8e8e8",
          padding: "48px 28px",
          backgroundColor: "#ffffff",
        }}
      >
        {/* Icon */}
        <div style={{ color: "#0d0d0d", marginBottom: 36 }}>{col.icon}</div>
        {/* Title + Desc */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <h3
            style={{
              margin: 0,
              fontSize: 20,
              fontWeight: 600,
              color: "#0d0d0d",
              letterSpacing: "-0.02em",
            }}
          >
            {col.title}
          </h3>
          <p
            style={{
              margin: 0,
              fontSize: 15,
              lineHeight: 1.6,
              color: "rgba(0,0,0,0.5)",
            }}
          >
            {col.desc}
          </p>
        </div>
      </div>
    ))}
  </div>
);

/* ── Ticker bar ── */
const tickerItems = [
  "Brightside Tuition",
  "Apex Academy",
  "Scholar's Hub",
  "EduFirst Centre",
  "Achievers Academy",
  "Star Tutors",
  "First Learning",
  "Focus Tuition",
];

const TickerBar = () => {
  const doubled = [...tickerItems, ...tickerItems];
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        borderTop: "1px solid #e8e8e8",
        backgroundColor: "#ffffff",
        overflow: "hidden",
      }}
    >
      {/* Left label */}
      <div
        style={{
          flexShrink: 0,
          padding: "32px",
          width: "200px",
          borderRight: "1px solid #e8e8e8",
          display: "flex",
          alignItems: "center",
        }}
      >
        <span
          style={{ fontSize: 13, color: "rgba(0,0,0,0.45)", fontWeight: 400 }}
        >
          Trusted by centres across the UK.
        </span>
      </div>

      {/* Scrolling ticker */}
      <div
        style={{
          flex: 1,
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          padding: "32px 0",
          maskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: 40,
            alignItems: "center",
            animation: "ticker-scroll 24s linear infinite",
            whiteSpace: "nowrap",
          }}
        >
          {doubled.map((name, i) => (
            <span
              key={i}
              style={{
                fontSize: 12,
                fontWeight: 500,
                color: "rgba(0,0,0,0.35)",
                letterSpacing: "0.01em",
                textTransform: "uppercase",
                flexShrink: 0,
              }}
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ── Hero ── */
const Hero = () => {
  const avatars = [
    { bg: "#E8D5FF", initials: "SK" },
    { bg: "#D5E8FF", initials: "MA" },
    { bg: "#D5FFE8", initials: "PM" },
    { bg: "#FFE8D5", initials: "DO" },
  ];

  return (
    <>
      {/* Ticker animation */}
      <style>{`
        @keyframes ticker-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>

      <section style={{ background: "#f7f5f2", paddingTop: 0 }}>
        <div className="mx-auto px-2 md:px-2" style={{ maxWidth: "1380px" }}>
          <div
            style={{
              background: "#FFFFFF",
              paddingTop: "140px",
              overflow: "hidden",
              border: "1px solid #e8e8e8",
              borderTop: "none",
            }}
          >
            {/* ── Centered text content ── */}
            <div className="px-5 md:px-0" style={{ textAlign: "center" }}>
              {/* Social proof pill */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease, delay: 0 }}
                style={{
                  marginBottom: "24px",
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    background: "#FFFFFF",
                    border: "1px solid #e8e8e8",
                    borderRadius: "999px",
                    padding: "5px 12px 5px 7px",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
                  }}
                >
                  {/* Avatars */}
                  <div style={{ display: "flex", alignItems: "center" }}>
                    {avatars.map((av, i) => (
                      <div
                        key={i}
                        style={{
                          width: 24,
                          height: 24,
                          borderRadius: "50%",
                          backgroundColor: av.bg,
                          border: "2px solid #FFFFFF",
                          marginLeft: i === 0 ? 0 : -6,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "7px",
                          fontWeight: 600,
                          color: "#15191E",
                          position: "relative",
                          zIndex: avatars.length - i,
                          flexShrink: 0,
                        }}
                      >
                        {av.initials}
                      </div>
                    ))}
                  </div>
                  {/* Stars */}
                  <div style={{ display: "flex", gap: 1 }}>
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} />
                    ))}
                  </div>
                  <span
                    style={{
                      fontSize: "12px",
                      fontWeight: 500,
                      color: "#15191E",
                      whiteSpace: "nowrap",
                    }}
                  >
                    4.9/5&nbsp;&nbsp;·&nbsp;&nbsp;Over 500+ Reviews
                  </span>
                </div>
              </motion.div>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease, delay: 0.1 }}
                className="text-[36px] md:text-[58px]"
                style={{
                  fontWeight: 600,
                  lineHeight: 1.08,
                  letterSpacing: "-0.035em",
                  textAlign: "center",
                  color: "#0D0D0D",
                  margin: "0 0 16px",
                }}
              >
                Your entire tuition centre.
                <br />
                Managed in one place.
              </motion.h1>

              {/* Subheadline */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease, delay: 0.2 }}
                className="text-[13px] md:text-[15px]"
                style={{
                  fontWeight: 400,
                  lineHeight: 1.65,
                  color: "rgba(0,0,0,0.5)",
                  textAlign: "center",
                  maxWidth: "640px",
                  margin: "0 auto 32px",
                }}
              >
                TuitionSpace handles your students, teachers, attendance, and
                payments in one place. Spend less time on admin and more time
                growing.
              </motion.p>

              {/* CTAs + microcopy */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease, delay: 0.3 }}
              >
                <div
                  className="flex flex-col sm:flex-row justify-center"
                  style={{ gap: "10px", marginBottom: "14px" }}
                >
                  <a
                    href="https://app.tuitionspace.co/signup"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "#ec6c36",
                      color: "#FFFFFF",
                      padding: "11px 22px",
                      borderRadius: "8px",
                      fontSize: "14px",
                      fontWeight: 500,
                      textDecoration: "none",
                      transition: "background 0.15s ease",
                    }}
                    onMouseEnter={(e) =>
                      ((e.currentTarget as HTMLElement).style.background =
                        "#fe5e37")
                    }
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLElement).style.background =
                        "#ec6c36")
                    }
                  >
                    Start 14-Day Trial
                  </a>
                  <a
                    href="https://calendly.com/barak-kuchai/30min"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "#fafafa",
                      color: "#0D0D0D",
                      padding: "11px 22px",
                      borderRadius: "8px",
                      fontSize: "14px",
                      fontWeight: 500,
                      textDecoration: "none",
                      border: "1px solid #e8e8e8",
                      transition: "background 0.15s ease",
                    }}
                    onMouseEnter={(e) =>
                      ((e.currentTarget as HTMLElement).style.background =
                        "#f0f0ee")
                    }
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLElement).style.background =
                        "#fafafa")
                    }
                  >
                    Book a Demo
                  </a>
                </div>
                <p
                  style={{
                    fontSize: "12px",
                    color: "rgba(0,0,0,0.35)",
                    textAlign: "center",
                    fontWeight: 400,
                    margin: 0,
                  }}
                >
                  No credit card required
                </p>
              </motion.div>
            </div>
            {/* ── end text content ── */}

            {/* App mockup */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease, delay: 0.42 }}
              style={{ marginTop: "48px" }}
            >
              <div
                style={{
                  backgroundImage: "url(/bg-image.webp)",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  height: "800px",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    maxWidth: "1180px",
                    padding: "0 16px",
                  }}
                >
                  <img
                    src="/dashboard.png"
                    alt="TuitionSpace Dashboard"
                    style={{
                      width: "100%",
                      height: "auto",
                      display: "block",
                      borderRadius: 0,
                      boxShadow: "0 8px 60px rgba(0,0,0,0.22)",
                    }}
                  />
                </div>
              </div>
            </motion.div>

            {/* Feature strip (3 columns with left borders) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease, delay: 0.55 }}
            >
              <FeatureStrip />
            </motion.div>

            {/* Ticker bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, ease, delay: 0.65 }}
            >
              <TickerBar />
            </motion.div>
          </div>
          {/* ── end white card ── */}
        </div>
      </section>
    </>
  );
};

export default Hero;
