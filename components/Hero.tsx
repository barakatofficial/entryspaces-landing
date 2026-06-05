"use client";

import { motion } from "motion/react";
import { useIsMobile } from "@/hooks/useIsMobile";

const ease: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

const GRAIN_URL = `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`;

const Star = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="#ff5900">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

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

const FeatureStrip = ({ isMobile }: { isMobile: boolean }) => (
  <div style={{ borderTop: "1px solid #e8e8e8" }}>
    <div
      style={{
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr 1fr" : "1fr 1fr 1fr 1fr",
      }}
    >
      {featureCols.map((col, i) => (
        <div
          key={col.title}
          style={{
            borderLeft: isMobile
              ? i % 2 === 0
                ? "none"
                : "1px solid #e8e8e8"
              : i === 0
                ? "none"
                : "1px solid #e8e8e8",
            borderTop: isMobile && i >= 2 ? "1px solid #e8e8e8" : "none",
            padding: isMobile ? "28px 20px" : "48px 28px",
            backgroundColor: "#ffffff",
          }}
        >
          <div style={{ color: "#0d0d0d", marginBottom: isMobile ? 20 : 36 }}>
            {col.icon}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <h3
              style={{
                margin: 0,
                fontSize: isMobile ? 16 : 20,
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
                fontSize: isMobile ? 13 : 15,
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
  </div>
);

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

const TickerBar = ({ isMobile }: { isMobile: boolean }) => {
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
      {!isMobile && (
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
      )}
      <div
        style={{
          flex: 1,
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          padding: isMobile ? "20px 0" : "32px 0",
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

const Hero = () => {
  const isMobile = useIsMobile();

  const avatars = [
    { bg: "#E8D5FF", initials: "SK" },
    { bg: "#D5E8FF", initials: "MA" },
    { bg: "#D5FFE8", initials: "PM" },
    { bg: "#FFE8D5", initials: "DO" },
  ];

  return (
    <>
      <style>{`
        @keyframes ticker-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>

      <section style={{ background: "#f7f5f2", paddingTop: "60px" }}>
        <div className="mx-auto px-2 md:px-2" style={{ maxWidth: "1380px" }}>
          <div
            style={{
              background: "#FFFFFF",
              paddingTop: isMobile ? "64px" : "140px",
              overflow: "hidden",
              border: "1px solid #e8e8e8",
              borderTop: "none",
            }}
          >
            {/* Centered text content */}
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
                    4.9/5&nbsp;&nbsp;·&nbsp;&nbsp;Early adopter reviews
                  </span>
                </div>
              </motion.div>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease, delay: 0.1 }}
                style={{
                  fontWeight: 600,
                  lineHeight: 1.08,
                  letterSpacing: "-0.035em",
                  textAlign: "center",
                  color: "#0D0D0D",
                  margin: "0 0 16px",
                  fontSize: isMobile ? "32px" : "58px",
                }}
              >
                Your entire tuition centre.
                <br />
                Managed in one space.
              </motion.h1>

              {/* Subheadline */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease, delay: 0.2 }}
                style={{
                  fontWeight: 400,
                  lineHeight: 1.65,
                  color: "rgba(0,0,0,0.5)",
                  textAlign: "center",
                  maxWidth: "640px",
                  margin: "0 auto 32px",
                  fontSize: isMobile ? "14px" : "15px",
                }}
              >
                TuitionSpace handles your students, teachers, attendance, and
                payments in one place. Spend less time on admin and more time
                growing.
              </motion.p>

              {/* CTAs */}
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
                      background: "#ff5900",
                      color: "#FFFFFF",
                      padding: "12px 22px",
                      borderRadius: "8px",
                      fontSize: "14px",
                      fontWeight: 500,
                      textDecoration: "none",
                      transition: "background 0.15s ease",
                    }}
                    onMouseEnter={(e) =>
                      ((e.currentTarget as HTMLElement).style.background =
                        "#e64f00")
                    }
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLElement).style.background =
                        "#ff5900")
                    }
                  >
                    Start 7-Day Trial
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
                      padding: "12px 22px",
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

            {/* App mockup */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease, delay: 0.42 }}
              style={{ marginTop: isMobile ? "32px" : "48px" }}
            >
              <div
                style={{
                  position: "relative",
                  height: isMobile ? "220px" : "800px",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: isMobile ? "flex-start" : "center",
                  paddingTop: isMobile ? "20px" : "0",
                  overflow: "hidden",
                }}
              >
                {/* Blurred background */}
                <div
                  style={{
                    position: "absolute",
                    inset: "-20px",
                    backgroundImage: "url(/bg-v1.jpeg)",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    filter: "blur(18px)",
                    transform: "scale(1.08)",
                  }}
                />
                {/* Grain overlay */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage: GRAIN_URL,
                    backgroundRepeat: "repeat",
                    backgroundSize: "200px 200px",
                    opacity: 0.09,
                    pointerEvents: "none",
                    zIndex: 1,
                  }}
                />
                {/* Dashboard screenshot */}
                <div
                  style={{
                    position: "relative",
                    zIndex: 2,
                    width: "100%",
                    maxWidth: "1180px",
                    padding: "0 16px",
                  }}
                >
                  <img
                    src="/dashbaord-v1.png"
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

            {/* Feature strip */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease, delay: 0.55 }}
            >
              <FeatureStrip isMobile={isMobile} />
            </motion.div>

            {/* Ticker bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, ease, delay: 0.65 }}
            >
              <TickerBar isMobile={isMobile} />
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
