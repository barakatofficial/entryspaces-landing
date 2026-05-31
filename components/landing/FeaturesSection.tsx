"use client";

import { motion } from "motion/react";

const ease: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

/* ── Grain overlay SVG as data URI ── */
const GRAIN_URL = `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`;

/* ── Right panel: blurred bg + grain + screenshot ── */
const ImagePanel = ({ src, alt }: { src: string; alt: string }) => (
  <div
    style={{
      position: "relative",
      overflow: "hidden",
      width: "100%",
      height: "100%",
      minHeight: "480px",
    }}
  >
    {/* Blurred bg image */}
    <div
      style={{
        position: "absolute",
        inset: "-20px",
        backgroundImage: "url(/bg-image.webp)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        filter: "blur(10px)",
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
        opacity: 0.07,
        pointerEvents: "none",
      }}
    />
    {/* Dark tint */}
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: "rgba(0,0,0,0.18)",
        pointerEvents: "none",
      }}
    />
    {/* Screenshot */}
    <div
      style={{
        position: "relative",
        zIndex: 2,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        padding: "40px 32px",
      }}
    >
      <img
        src={src}
        alt={alt}
        style={{
          width: "100%",
          maxWidth: "580px",
          height: "auto",
          display: "block",
          borderRadius: "6px",
          boxShadow: "0 16px 64px rgba(0,0,0,0.35)",
        }}
      />
    </div>
  </div>
);

/* ── Orange bullet ── */
const Bullet = ({ text }: { text: string }) => (
  <div style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
    <div
      style={{
        width: "18px",
        height: "18px",
        borderRadius: "50%",
        backgroundColor: "#ff5900",
        flexShrink: 0,
        marginTop: "2px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg
        width="9"
        height="9"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#fff"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 6L9 17l-5-5" />
      </svg>
    </div>
    <span
      style={{
        fontSize: "14px",
        lineHeight: 1.55,
        color: "rgba(0,0,0,0.6)",
        fontWeight: 400,
      }}
    >
      {text}
    </span>
  </div>
);

/* ── Feature row data ── */
const features = [
  {
    eyebrow: "Students",
    headingDark: "Every student,",
    headingMuted: "fully in view.",
    body: "Profiles, medical notes, class history, and enrolment records. Everything consolidated in one place so nothing falls through the gaps.",
    link: "See how it works",
    bullets: [
      "Add custom fields: medical notes, guardian contacts, learning needs",
      "One-click view of class history, attendance rate, and outstanding balance",
      "Enrolment and withdrawal handled without spreadsheets",
    ],
    image: "/dashboard.png",
    imageAlt: "Student management dashboard",
  },
  {
    eyebrow: "Attendance",
    headingDark: "Mark registers",
    headingMuted: "in seconds.",
    body: "Teachers mark attendance on any device. You see the update before the class ends. No chasing, no paper forms.",
    link: "See how it works",
    bullets: [
      "Digital registers accessible from phone or tablet",
      "Real-time dashboard updates as teachers mark in class",
      "Automatic absence alerts sent to parents",
    ],
    image: "/attendance.png",
    imageAlt: "Attendance tracking interface",
  },
  {
    eyebrow: "Payments",
    headingDark: "Every invoice,",
    headingMuted: "every payment.",
    body: "Set up monthly subscriptions, send one-off invoices, or log a cash payment manually. Parents see their balance in real time. You see exactly who owes what.",
    link: "See how it works",
    bullets: [
      "Monthly subscriptions with automatic pro-rata billing for mid-month joiners",
      "One-off invoices parents can view and pay directly from their portal",
      "Record offline payments — cash, bank transfer, or anything else — in seconds",
    ],
    image: "/dashboard.png",
    imageAlt: "Payments and invoicing dashboard",
  },
  {
    eyebrow: "Teachers",
    headingDark: "Your whole team,",
    headingMuted: "in one view.",
    body: "Invite teachers, assign them to classes, and see exactly who taught what and when. No more piecing together registers or chasing status updates after the fact.",
    link: "See how it works",
    bullets: [
      "Each teacher gets their own login to mark registers for assigned classes",
      "You see every class taught, by whom, and who attended. All in real time.",
      "Track each teacher's performance, classes taught, and attendance patterns",
    ],
    image: "/dashboard.png",
    imageAlt: "Teacher management dashboard",
  },
  {
    eyebrow: "Parents",
    headingDark: "Parents in the loop,",
    headingMuted: "without the calls.",
    body: "Give parents a portal where they can see their child's attendance, outstanding balance, and messages from you. Fewer calls, fewer WhatsApp messages, fewer interruptions.",
    link: "See how it works",
    bullets: [
      "Parents log in and see live attendance, balance, and payment history",
      "Send messages directly through the platform. No WhatsApp needed.",
      "Absence alerts sent to parents automatically when a student misses class",
    ],
    image: "/dashboard.png",
    imageAlt: "Parent portal",
  },
  {
    eyebrow: "Analytics",
    headingDark: "Data that shows you",
    headingMuted: "what's really happening.",
    body: "See which classes are performing, which students are at risk of dropping out, and where your revenue is coming from. No manual reports, no guesswork.",
    link: "See how it works",
    bullets: [
      "Revenue trends, outstanding balances, and payment summaries at a glance",
      "Spot attendance patterns early before a student disengages",
      "Teacher performance data across every class and session",
    ],
    image: "/dashboard.png",
    imageAlt: "Analytics and reporting dashboard",
  },
];

/* ── Single feature row ── */
const FeatureRow = ({
  feature,
  index,
  isLast,
}: {
  feature: (typeof features)[0];
  index: number;
  isLast: boolean;
}) => {
  const isEven = index % 2 === 0;

  const contentPanel = (
    <div
      style={{
        width: "50%",
        padding: "72px 64px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: "0px",
      }}
    >
      {/* Eyebrow */}
      <div
        style={{
          fontSize: "11px",
          fontWeight: 600,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: "#ff5900",
          marginBottom: "20px",
        }}
      >
        {feature.eyebrow}
      </div>

      {/* Headline */}
      <h3
        style={{
          margin: "0 0 18px",
          fontSize: "32px",
          fontWeight: 600,
          lineHeight: 1.1,
          letterSpacing: "-0.03em",
        }}
      >
        <span style={{ color: "#0d0d0d" }}>{feature.headingDark}</span>
        <br />
        <span style={{ color: "rgba(13,13,13,0.3)" }}>
          {feature.headingMuted}
        </span>
      </h3>

      {/* Body */}
      <p
        style={{
          margin: "0 0 20px",
          fontSize: "15px",
          lineHeight: 1.65,
          color: "rgba(0,0,0,0.5)",
          fontWeight: 400,
          maxWidth: "400px",
        }}
      >
        {feature.body}
      </p>

      {/* Link */}
      <a
        href="#"
        style={{
          fontSize: "13px",
          fontWeight: 500,
          color: "#0d0d0d",
          textDecoration: "underline",
          textUnderlineOffset: "3px",
          marginBottom: "32px",
          display: "inline-block",
        }}
      >
        {feature.link}
      </a>

      {/* Bullets */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          marginTop: "96px",
        }}
      >
        {feature.bullets.map((b) => (
          <Bullet key={b} text={b} />
        ))}
      </div>
    </div>
  );

  const imagePanel = (
    <div
      style={{
        width: "50%",
        borderLeft: isEven ? "1px solid #e8e8e8" : "none",
        borderRight: isEven ? "none" : "1px solid #e8e8e8",
      }}
    >
      <ImagePanel src={feature.image} alt={feature.imageAlt} />
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease }}
      style={{
        display: "flex",
        flexDirection: "row",
        borderTop: index === 0 ? "none" : "1px solid #e8e8e8",
        minHeight: "480px",
      }}
    >
      {isEven ? (
        <>
          {contentPanel}
          {imagePanel}
        </>
      ) : (
        <>
          {imagePanel}
          {contentPanel}
        </>
      )}
    </motion.div>
  );
};

/* ── Main component ── */
const FeaturesSection = () => {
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
          {/* ── Section header ── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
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
                  Features
                </span>
              </div>
            </div>

            {/* Grid row: h2 left | subtext right */}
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
                <span style={{ color: "#0d0d0d" }}>Built for how tuition</span>
                <br />
                <span style={{ color: "rgba(13,13,13,0.3)" }}>centres actually work.</span>
              </h2>

              <p
                style={{
                  margin: 0,
                  fontSize: "18px",
                  lineHeight: 1.65,
                  color: "rgba(0,0,0,0.5)",
                  fontWeight: 400,
                  maxWidth: "480px",
                  textAlign: "right",
                  flexShrink: 0,
                  paddingTop: "6px",
                }}
              >
                Students, teachers, attendance, payments, and parent communication. All managed together, without spreadsheets or WhatsApp chains.
              </p>
            </div>
          </motion.div>

          {/* ── Feature rows ── */}
          {features.map((feature, index) => (
            <FeatureRow
              key={feature.eyebrow}
              feature={feature}
              index={index}
              isLast={index === features.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
