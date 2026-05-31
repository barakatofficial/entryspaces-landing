"use client";

import { useState } from "react";
import { motion } from "motion/react";

const ease: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

/* ── Check icon (orange) ── */
const Check = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#ff5900"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ flexShrink: 0 }}
  >
    <path d="M20 6L9 17l-5-5" />
  </svg>
);

/* ── X icon (grey) ── */
const X = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="rgba(0,0,0,0.35)"
    strokeWidth="2"
    strokeLinecap="round"
    style={{ flexShrink: 0 }}
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

/* ── Star ── */
const Star = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="#ff5900">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

/* ── Feature row ── */
const FeatureItem = ({
  label,
  included,
}: {
  label: string;
  included: boolean;
}) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: "10px",
      opacity: included ? 1 : 0.45,
    }}
  >
    {included ? <Check /> : <X />}
    <span
      style={{ fontSize: "13px", color: "rgba(0,0,0,0.55)", lineHeight: 1.5 }}
    >
      {label}
    </span>
  </div>
);

/* ── Feature group ── */
const FeatureGroup = ({
  title,
  items,
}: {
  title: string;
  items: { label: string; included: boolean }[];
}) => (
  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
    <span
      style={{
        fontSize: "12px",
        fontWeight: 600,
        color: "#0d0d0d",
        letterSpacing: "0.01em",
      }}
    >
      {title}
    </span>
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      {items.map((item) => (
        <FeatureItem
          key={item.label}
          label={item.label}
          included={item.included}
        />
      ))}
    </div>
  </div>
);

/* ── Plan data ── */
const plans = [
  {
    name: "Solo",
    headline: "Just you.",
    desc: "You teach, you manage. Everything you need to run up to 15 students — without a single spreadsheet.",
    monthlyPrice: "£15",
    yearlyPrice: "£12",
    ctaStyle: "muted" as const,
    features: [
      {
        title: "Students & Attendance",
        items: [
          { label: "Up to 15 students", included: true },
          { label: "Student profiles & class scheduling", included: true },
          { label: "Digital registers", included: true },
          { label: "Bulk student import", included: false },
        ],
      },
      {
        title: "Payments & Communication",
        items: [
          { label: "Subscriptions, invoices & offline payments", included: true },
          { label: "Payment reminders & tracking", included: true },
          { label: "Parent portal", included: true },
          { label: "Parent messaging", included: true },
          { label: "Analytics & reporting", included: true },
        ],
      },
      {
        title: "Teacher Management",
        items: [
          { label: "Multiple teacher accounts", included: false },
          { label: "Teachers mark their own registers", included: false },
          { label: "Track teacher performance & attendance", included: false },
          { label: "Live visibility across every class", included: false },
        ],
      },
    ],
  },
  {
    name: "Centre",
    headline: "Your whole team.",
    desc: "Give every teacher their own login. They mark their own registers. You see it live — without asking anyone.",
    monthlyPrice: "£49",
    yearlyPrice: "£39",
    ctaStyle: "dark" as const,
    features: [
      {
        title: "Students & Attendance",
        items: [
          { label: "Unlimited students", included: true },
          { label: "Student profiles & class scheduling", included: true },
          { label: "Digital registers", included: true },
          { label: "Bulk student import", included: true },
        ],
      },
      {
        title: "Payments & Communication",
        items: [
          { label: "Subscriptions, invoices & offline payments", included: true },
          { label: "Payment reminders & tracking", included: true },
          { label: "Parent portal", included: true },
          { label: "Parent messaging", included: true },
          { label: "Analytics & reporting", included: true },
        ],
      },
      {
        title: "Teacher Management",
        items: [
          { label: "Multiple teacher accounts", included: true },
          { label: "Teachers mark their own registers", included: true },
          { label: "Track teacher performance & attendance", included: true },
          { label: "Live visibility across every class", included: true },
        ],
      },
    ],
  },
];

/* ── Scrolling feature cards data ── */
const featureCards = [
  {
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
    title: "Student Profiles",
    desc: "Store medical notes, guardian contacts, and learning needs all in one place.",
  },
  {
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
    title: "Class Scheduling",
    desc: "Set recurring sessions and assign teachers in seconds.",
  },
  {
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
      </svg>
    ),
    title: "Digital Registers",
    desc: "Teachers mark attendance live from any phone or tablet.",
  },
  {
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <rect x="1" y="4" width="22" height="16" rx="2" />
        <line x1="1" y1="10" x2="23" y2="10" />
      </svg>
    ),
    title: "Subscriptions & Invoices",
    desc: "Set up monthly subscriptions, send one-off invoices, or record cash payments manually.",
  },
  {
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    ),
    title: "Payment Tracking",
    desc: "See who has paid and who hasn't. No spreadsheet required.",
  },
  {
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
        <path d="M22 4L12 14.01l-3-3" />
      </svg>
    ),
    title: "Parent Portal",
    desc: "Parents check balance, attendance, and messages without calling you.",
  },
  {
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 01-3.46 0" />
      </svg>
    ),
    title: "Absence Alerts",
    desc: "Parents notified automatically when a student misses class.",
  },
  {
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    title: "Revenue Analytics",
    desc: "Track income trends and outstanding balances at a glance.",
  },
  {
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
    title: "Bulk Student Import",
    desc: "Add your existing students from a spreadsheet in one go.",
  },
  {
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
    title: "Multi-site Management",
    desc: "Run multiple centre locations from a single dashboard.",
  },
];

/* ── Ticker ── */
const tickerItems = [
  "Brightside Tuition",
  "Apex Academy",
  "Scholar's Hub",
  "EduFirst Centre",
  "Achievers Academy",
  "Star Tutors",
  "Prime Learning",
  "Focus Tuition",
];

const BottomTicker = () => {
  const doubled = [...tickerItems, ...tickerItems];
  return (
    <div style={{ display: "flex", borderTop: "1px solid #e8e8e8" }}>
      <div
        style={{
          flexShrink: 0,
          width: "220px",
          padding: "28px 32px",
          borderRight: "1px solid #e8e8e8",
          display: "flex",
          alignItems: "center",
        }}
      >
        <span
          style={{
            fontSize: "12px",
            color: "rgba(0,0,0,0.4)",
            fontWeight: 400,
            lineHeight: 1.5,
          }}
        >
          Chosen by centres across the UK.
        </span>
      </div>
      <div
        style={{
          flex: 1,
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          padding: "28px 0",
          maskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: "40px",
            alignItems: "center",
            animation: "ticker-scroll 24s linear infinite",
            whiteSpace: "nowrap",
          }}
        >
          {doubled.map((name, i) => (
            <span
              key={i}
              style={{
                fontSize: "11px",
                fontWeight: 500,
                color: "rgba(0,0,0,0.3)",
                letterSpacing: "0.08em",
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

/* ── Main component ── */
const PricingSection = () => {
  const [yearly, setYearly] = useState(false);

  return (
    <section style={{ background: "#f7f5f2", paddingTop: "32px" }}>
      <div className="mx-auto px-2 md:px-2" style={{ maxWidth: "1380px" }}>
        <div
          style={{
            background: "#ffffff",
            border: "1px solid #e8e8e8",
            overflow: "hidden",
          }}
        >
          {/* ── Header ── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease }}
            style={{
              padding: "40px 48px",
              borderBottom: "1px solid #e8e8e8",
              display: "flex",
              flexDirection: "column",
              gap: "140px",
            }}
          >
            {/* Pill */}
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
                  Pricing
                </span>
              </div>
            </div>

            {/* h2 + toggle */}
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
                  maxWidth: "620px",
                }}
              >
                <span style={{ color: "#0d0d0d" }}>Simple pricing.</span>
                <br />
                <span style={{ color: "rgba(13,13,13,0.3)" }}>
                  Built for growing centres.
                </span>
              </h2>

              {/* Toggle */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  border: "1px solid #e8e8e8",
                  borderRadius: "8px",
                  backgroundColor: "#fafafa",
                  padding: "4px",
                  gap: "2px",
                  flexShrink: 0,
                }}
              >
                <button
                  onClick={() => setYearly(false)}
                  style={{
                    padding: "7px 16px",
                    borderRadius: "6px",
                    fontSize: "13px",
                    fontWeight: 500,
                    border: "none",
                    cursor: "pointer",
                    backgroundColor: !yearly ? "#ffffff" : "transparent",
                    color: !yearly ? "#0d0d0d" : "rgba(0,0,0,0.4)",
                    boxShadow: !yearly ? "0 1px 3px rgba(0,0,0,0.08)" : "none",
                    transition: "all 0.15s ease",
                  }}
                >
                  Monthly
                </button>
                <button
                  onClick={() => setYearly(true)}
                  style={{
                    padding: "7px 16px",
                    borderRadius: "6px",
                    fontSize: "13px",
                    fontWeight: 500,
                    border: "none",
                    cursor: "pointer",
                    backgroundColor: yearly ? "#ffffff" : "transparent",
                    color: yearly ? "#0d0d0d" : "rgba(0,0,0,0.4)",
                    boxShadow: yearly ? "0 1px 3px rgba(0,0,0,0.08)" : "none",
                    transition: "all 0.15s ease",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  Yearly
                  <span
                    style={{
                      fontSize: "10px",
                      fontWeight: 600,
                      color: "#ff5900",
                      backgroundColor: "rgba(254,94,55,0.07)",
                      border: "1px solid rgba(254,94,55,0.15)",
                      borderRadius: "999px",
                      padding: "2px 7px",
                    }}
                  >
                    Save 20%
                  </span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* ── Pricing cards ── */}
          <div style={{ display: "flex", borderBottom: "1px solid #e8e8e8" }}>
            {plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease, delay: i * 0.1 }}
                style={{
                  width: "33.333%",
                  borderLeft: i === 0 ? "none" : "1px solid #e8e8e8",
                  padding: "40px 48px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "32px",
                }}
              >
                {/* Top: plan name + desc + price + CTA */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "20px",
                  }}
                >
                  {/* Plan badge + headline + desc */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "10px",
                    }}
                  >
                    <div
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        border: "1px solid #e8e8e8",
                        borderRadius: "999px",
                        padding: "4px 12px",
                        backgroundColor: "#fbf9f7",
                        width: "fit-content",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "11px",
                          fontWeight: 500,
                          color: "rgba(0,0,0,0.5)",
                        }}
                      >
                        {plan.name}
                      </span>
                    </div>
                    <h3
                      style={{
                        margin: 0,
                        fontSize: "26px",
                        fontWeight: 700,
                        letterSpacing: "-0.025em",
                        color: "#0d0d0d",
                        lineHeight: 1.1,
                      }}
                    >
                      {plan.headline}
                    </h3>
                    <p
                      style={{
                        margin: 0,
                        fontSize: "13px",
                        color: "rgba(0,0,0,0.45)",
                        lineHeight: 1.6,
                      }}
                    >
                      {plan.desc}
                    </p>
                  </div>

                  {/* Price */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "baseline",
                      gap: "4px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "48px",
                        fontWeight: 600,
                        color: "#0d0d0d",
                        letterSpacing: "-0.03em",
                        lineHeight: 1,
                      }}
                    >
                      {yearly ? plan.yearlyPrice : plan.monthlyPrice}
                    </span>
                    <span
                      style={{
                        fontSize: "14px",
                        color: "rgba(0,0,0,0.4)",
                        fontWeight: 400,
                      }}
                    >
                      /mo
                    </span>
                  </div>

                  {/* CTA + microcopy */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "10px",
                    }}
                  >
                    <a
                      href="https://app.tuitionspace.co/signup"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: "11px 20px",
                        borderRadius: "8px",
                        fontSize: "13px",
                        fontWeight: 600,
                        textDecoration: "none",
                        border: "1px solid #e8e8e8",
                        cursor: "pointer",
                        backgroundColor:
                          plan.ctaStyle === "dark" ? "#0d0d0d" : "#fbf9f7",
                        color: plan.ctaStyle === "dark" ? "#ffffff" : "#0d0d0d",
                        transition: "opacity 0.15s ease",
                      }}
                      onMouseEnter={(e) =>
                        ((e.currentTarget as HTMLElement).style.opacity =
                          "0.82")
                      }
                      onMouseLeave={(e) =>
                        ((e.currentTarget as HTMLElement).style.opacity = "1")
                      }
                    >
                      Start Free Trial
                    </a>
                    <span
                      style={{
                        fontSize: "11px",
                        color: "rgba(0,0,0,0.35)",
                        textAlign: "center",
                      }}
                    >
                      {yearly
                        ? "Billed yearly. Cancel anytime."
                        : "Billed monthly. Cancel anytime."}
                    </span>
                  </div>
                </div>

                {/* Divider */}
                <div style={{ height: "1px", backgroundColor: "#e8e8e8" }} />

                {/* Feature groups */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "24px",
                  }}
                >
                  {plan.features.map((group) => (
                    <FeatureGroup
                      key={group.title}
                      title={group.title}
                      items={group.items}
                    />
                  ))}
                </div>
              </motion.div>
            ))}

            {/* ── Third column: scrolling feature cards ── */}
            <div
              style={{
                width: "33.333%",
                borderLeft: "1px solid #e8e8e8",
                backgroundColor: "#f7f5f2",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <style>{`
                @keyframes scroll-up {
                  from { transform: translateY(0); }
                  to { transform: translateY(-50%); }
                }
              `}</style>

              {/* Eyebrow */}
              <div style={{ padding: "28px 28px 20px" }}>
                <p
                  style={{
                    margin: 0,
                    fontSize: "11px",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "rgba(0,0,0,0.35)",
                  }}
                >
                  Everything included
                </p>
              </div>

              {/* Scrolling cards */}
              <div style={{ flex: 1, position: "relative", minHeight: 0 }}>
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    overflow: "hidden",
                    maskImage:
                      "linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)",
                    WebkitMaskImage:
                      "linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "10px",
                      padding: "0 28px",
                      animation: "scroll-up 18s linear infinite",
                    }}
                  >
                    {[...featureCards, ...featureCards].map((card, i) => (
                      <div
                        key={i}
                        style={{
                          background: "#ffffff",
                          border: "1px solid #e8e8e8",
                          borderRadius: "10px",
                          padding: "16px 18px",
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "14px",
                          flexShrink: 0,
                        }}
                      >
                        <div
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "8px",
                            backgroundColor: "#f7f5f2",
                            border: "1px solid #e8e8e8",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "#0d0d0d",
                            flexShrink: 0,
                          }}
                        >
                          {card.icon}
                        </div>
                        <div>
                          <div
                            style={{
                              fontSize: "13px",
                              fontWeight: 600,
                              color: "#0d0d0d",
                              marginBottom: "4px",
                            }}
                          >
                            {card.title}
                          </div>
                          <div
                            style={{
                              fontSize: "12px",
                              color: "rgba(0,0,0,0.45)",
                              lineHeight: 1.55,
                            }}
                          >
                            {card.desc}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Testimonial */}
              <div
                style={{
                  padding: "20px 28px 28px",
                  borderTop: "1px solid #e8e8e8",
                }}
              >
                <div
                  style={{ display: "flex", gap: "2px", marginBottom: "12px" }}
                >
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} />
                  ))}
                </div>
                <p
                  style={{
                    margin: "0 0 14px",
                    fontSize: "13px",
                    lineHeight: 1.65,
                    color: "#0d0d0d",
                    fontWeight: 500,
                  }}
                >
                  "We went from three spreadsheets and a WhatsApp group to fully
                  running on TuitionSpace in a weekend. Best decision we made
                  this year."
                </p>
                <div
                  style={{ display: "flex", alignItems: "center", gap: "10px" }}
                >
                  <div
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "50%",
                      backgroundColor: "#E8D5FF",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "9px",
                      fontWeight: 600,
                      color: "#15191E",
                      flexShrink: 0,
                    }}
                  >
                    PM
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: "12px",
                        fontWeight: 600,
                        color: "#0d0d0d",
                      }}
                    >
                      Priya Mehta
                    </div>
                    <div style={{ fontSize: "11px", color: "rgba(0,0,0,0.4)" }}>
                      Director, Sunrise Tuition Centre
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Support row ── */}
          <div style={{ display: "flex", borderBottom: "1px solid #e8e8e8" }}>
            {/* Left: custom plan */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease }}
              style={{
                width: "100%",
                padding: "48px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "32px",
              }}
            >
              <div
                style={{ display: "flex", alignItems: "center", gap: "16px" }}
              >
                {/* Avatar with online dot */}
                <div style={{ position: "relative", flexShrink: 0 }}>
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "50%",
                      backgroundColor: "#E8D5FF",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "12px",
                      fontWeight: 600,
                      color: "#15191E",
                    }}
                  >
                    BK
                  </div>
                  <div
                    style={{
                      position: "absolute",
                      bottom: "1px",
                      right: "1px",
                      width: "10px",
                      height: "10px",
                      borderRadius: "50%",
                      backgroundColor: "#ff5900",
                      border: "2px solid #ffffff",
                    }}
                  />
                </div>
                <div>
                  <div
                    style={{
                      fontSize: "14px",
                      fontWeight: 600,
                      color: "#0d0d0d",
                      marginBottom: "4px",
                    }}
                  >
                    Running a larger centre?
                  </div>
                  <div
                    style={{
                      fontSize: "13px",
                      color: "rgba(0,0,0,0.45)",
                      lineHeight: 1.5,
                    }}
                  >
                    Custom limits and dedicated onboarding available.
                  </div>
                </div>
              </div>
              <a
                href="https://calendly.com/barak-kuchai/30min"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "10px 20px",
                  borderRadius: "8px",
                  fontSize: "13px",
                  fontWeight: 500,
                  textDecoration: "none",
                  border: "1px solid #e8e8e8",
                  backgroundColor: "#fbf9f7",
                  color: "#0d0d0d",
                  flexShrink: 0,
                  transition: "opacity 0.15s ease",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.opacity = "0.75")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.opacity = "1")
                }
              >
                Book a call
              </a>
            </motion.div>

          </div>

          {/* ── Bottom ticker ── */}
          <BottomTicker />
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
