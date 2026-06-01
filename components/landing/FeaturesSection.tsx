"use client";

import { motion } from "motion/react";
import { useIsMobile } from "@/hooks/useIsMobile";

const ease: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

const GRAIN_URL = `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`;

const ImagePanel = ({ src, alt, isMobile }: { src: string; alt: string; isMobile: boolean }) => (
  <div style={{ position: "relative", overflow: "hidden", width: "100%", height: "100%", minHeight: isMobile ? "220px" : "480px" }}>
    <div style={{ position: "absolute", inset: "-20px", backgroundImage: "url(/bg-v2.jpeg)", backgroundSize: "cover", backgroundPosition: "center", filter: "blur(10px)", transform: "scale(1.08)" }} />
    <div style={{ position: "absolute", inset: 0, backgroundImage: GRAIN_URL, backgroundRepeat: "repeat", backgroundSize: "200px 200px", opacity: 0.07, pointerEvents: "none" }} />
    <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(0,0,0,0.18)", pointerEvents: "none" }} />
    <div style={{ position: "relative", zIndex: 2, display: "flex", alignItems: "center", justifyContent: "center", height: "100%", padding: isMobile ? "24px 16px" : "40px 32px" }}>
      <img src={src} alt={alt} style={{ width: "100%", maxWidth: isMobile ? "100%" : "580px", height: "auto", display: "block", borderRadius: "0px", boxShadow: "0 16px 64px rgba(0,0,0,0.35)" }} />
    </div>
  </div>
);

const Bullet = ({ text }: { text: string }) => (
  <div style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
    <div style={{ width: "18px", height: "18px", borderRadius: "50%", backgroundColor: "#ff5900", flexShrink: 0, marginTop: "2px", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 6L9 17l-5-5" />
      </svg>
    </div>
    <span style={{ fontSize: "14px", lineHeight: 1.55, color: "rgba(0,0,0,0.6)", fontWeight: 400 }}>{text}</span>
  </div>
);

const parentAttendance = [
  { date: "Mon 26 May", status: "present" },
  { date: "Mon 19 May", status: "present" },
  { date: "Mon 12 May", status: "absent" },
  { date: "Mon 5 May", status: "present" },
  { date: "Mon 28 Apr", status: "present" },
];

const ParentPortalMock = ({ isMobile }: { isMobile: boolean }) => (
  <div style={{
    background: "#ffffff", border: "1px solid #e8e8e8",
    borderRadius: "12px", overflow: "hidden",
    width: "100%", maxWidth: isMobile ? "100%" : "380px",
    boxShadow: "0 24px 64px rgba(0,0,0,0.22)",
  }}>
    {/* Header */}
    <div style={{ background: "#0d0d0d", padding: "14px 18px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <img src="/TuitionSpaceOrangeFull-TransparentBG.png" alt="TuitionSpace" style={{ height: "16px", width: "auto" }} />
      <span style={{ fontSize: "10px", color: "rgba(255,255,255,0.4)", fontWeight: 500, letterSpacing: "0.05em" }}>Parent Portal</span>
    </div>

    <div style={{ padding: "18px" }}>
      {/* Student chip */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px", padding: "12px 14px", background: "#f7f5f2", borderRadius: "8px" }}>
        <div style={{ width: "34px", height: "34px", borderRadius: "50%", backgroundColor: "#E8D5FF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: 600, color: "#15191E", flexShrink: 0 }}>AH</div>
        <div>
          <div style={{ fontSize: "13px", fontWeight: 600, color: "#0d0d0d" }}>Ahmed Hassan</div>
          <div style={{ fontSize: "11px", color: "rgba(0,0,0,0.45)", marginTop: "1px" }}>GCSE Maths · Tuesday 5:00 pm</div>
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
        <div style={{ flex: 1, padding: "12px 14px", background: "#f7f5f2", borderRadius: "8px" }}>
          <div style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "0.07em", textTransform: "uppercase", color: "rgba(0,0,0,0.4)", marginBottom: "5px" }}>Balance due</div>
          <div style={{ fontSize: "20px", fontWeight: 700, color: "#0d0d0d", letterSpacing: "-0.02em", lineHeight: 1 }}>£120</div>
          <div style={{ fontSize: "10px", color: "rgba(0,0,0,0.4)", marginTop: "3px" }}>Due 1 Jun 2025</div>
        </div>
        <div style={{ flex: 1, padding: "12px 14px", background: "#f7f5f2", borderRadius: "8px" }}>
          <div style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "0.07em", textTransform: "uppercase", color: "rgba(0,0,0,0.4)", marginBottom: "5px" }}>Attendance</div>
          <div style={{ fontSize: "20px", fontWeight: 700, color: "#0d0d0d", letterSpacing: "-0.02em", lineHeight: 1 }}>87%</div>
          <div style={{ fontSize: "10px", color: "rgba(0,0,0,0.4)", marginTop: "3px" }}>Last 8 sessions</div>
        </div>
      </div>

      {/* Attendance log */}
      <div style={{ marginBottom: "14px" }}>
        <div style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "0.07em", textTransform: "uppercase", color: "rgba(0,0,0,0.4)", marginBottom: "8px" }}>Recent sessions</div>
        {parentAttendance.map((a, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 0", borderTop: i > 0 ? "1px solid #f0f0f0" : "none" }}>
            <span style={{ fontSize: "12px", color: "rgba(0,0,0,0.55)" }}>{a.date}</span>
            <span style={{
              display: "inline-flex", alignItems: "center", gap: "4px",
              fontSize: "10px", fontWeight: 600, padding: "3px 9px", borderRadius: "999px",
              background: a.status === "present" ? "#e6f7ef" : "#fff0f0",
              color: a.status === "present" ? "#1a7a4a" : "#c0392b",
            }}>
              {a.status === "present" ? "✓ Present" : "✗ Absent"}
            </span>
          </div>
        ))}
      </div>

      {/* Message */}
      <div style={{ padding: "11px 13px", background: "#fff8f5", border: "1px solid #ffe0d0", borderRadius: "8px" }}>
        <div style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: "#ff5900", marginBottom: "5px" }}>Message from centre</div>
        <div style={{ fontSize: "12px", color: "rgba(0,0,0,0.6)", lineHeight: 1.5 }}>Ahmed is making great progress. We'd like to discuss moving him to the advanced group next term.</div>
      </div>
    </div>
  </div>
);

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
    image: "/students-v1.png",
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
    image: "/attendance-v1.png",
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
    image: "/payments-v1.png",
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
    image: "/teachers-v1.png",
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
    image: "/parents-v1.png",
    imageAlt: "Parent portal",
    mockPortal: true,
  },
  {
    eyebrow: "Classes",
    headingDark: "Every class,",
    headingMuted: "under control.",
    body: "Create classes, set schedules, assign teachers, and manage enrolments — all from one screen. See exactly who is in each class and how it's performing at a glance.",
    link: "See how it works",
    bullets: [
      "Set days, times, subjects, and capacity limits for each class",
      "Assign teachers and enrol students in seconds — no back-and-forth needed",
      "See attendance history, revenue, and performance per class in one view",
    ],
    image: "/class-detail-v1.png",
    imageAlt: "Class management and scheduling",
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
    image: "/dashbaord-v1.png",
    imageAlt: "Analytics and reporting dashboard",
  },
];

const FeatureRow = ({ feature, index, isMobile }: { feature: (typeof features)[0]; index: number; isMobile: boolean }) => {
  const isEven = index % 2 === 0;

  const contentPanel = (
    <div style={{
      width: isMobile ? "100%" : "50%",
      padding: isMobile ? "36px 20px" : "72px 64px",
      display: "flex", flexDirection: "column", justifyContent: "center",
    }}>
      <div style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#ff5900", marginBottom: "16px" }}>
        {feature.eyebrow}
      </div>
      <h3 style={{ margin: "0 0 14px", fontSize: isMobile ? "24px" : "32px", fontWeight: 600, lineHeight: 1.1, letterSpacing: "-0.03em" }}>
        <span style={{ color: "#0d0d0d" }}>{feature.headingDark}</span>
        <br />
        <span style={{ color: "rgba(13,13,13,0.3)" }}>{feature.headingMuted}</span>
      </h3>
      <p style={{ margin: "0 0 16px", fontSize: isMobile ? "14px" : "15px", lineHeight: 1.65, color: "rgba(0,0,0,0.5)", fontWeight: 400, maxWidth: isMobile ? "100%" : "400px" }}>
        {feature.body}
      </p>
      <a href="#" style={{ fontSize: "13px", fontWeight: 500, color: "#0d0d0d", textDecoration: "underline", textUnderlineOffset: "3px", marginBottom: isMobile ? "24px" : "32px", display: "inline-block" }}>
        {feature.link}
      </a>
      <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: isMobile ? "8px" : "96px" }}>
        {feature.bullets.map((b) => <Bullet key={b} text={b} />)}
      </div>
    </div>
  );

  const imagePanel = (
    <div style={{
      width: isMobile ? "100%" : "50%",
      borderLeft: !isMobile && isEven ? "1px solid #e8e8e8" : "none",
      borderRight: !isMobile && !isEven ? "1px solid #e8e8e8" : "none",
      borderTop: isMobile ? "1px solid #e8e8e8" : "none",
    }}>
      {feature.mockPortal ? (
        <div style={{ position: "relative", overflow: "hidden", width: "100%", height: "100%", minHeight: isMobile ? "auto" : "480px", background: "#f7f5f2", display: "flex", alignItems: "center", justifyContent: "center", padding: isMobile ? "32px 20px" : "40px 32px" }}>
          <ParentPortalMock isMobile={isMobile} />
        </div>
      ) : (
        <ImagePanel src={feature.image} alt={feature.imageAlt} isMobile={isMobile} />
      )}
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
        flexDirection: isMobile ? "column" : "row",
        borderTop: index === 0 ? "none" : "1px solid #e8e8e8",
        minHeight: isMobile ? "auto" : "480px",
      }}
    >
      {/* On mobile always: content top, image bottom. On desktop: alternate. */}
      {isMobile ? (
        <>{contentPanel}{imagePanel}</>
      ) : isEven ? (
        <>{contentPanel}{imagePanel}</>
      ) : (
        <>{imagePanel}{contentPanel}</>
      )}
    </motion.div>
  );
};

const FeaturesSection = () => {
  const isMobile = useIsMobile();

  return (
    <section style={{ background: "#f7f5f2", paddingTop: "32px" }}>
      <div className="mx-auto px-2 md:px-2" style={{ maxWidth: "1380px" }}>
        <div style={{ background: "#ffffff", border: "1px solid #e8e8e8", overflow: "hidden" }}>

          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease }}
            style={{
              padding: isMobile ? "28px 20px" : "40px 48px",
              borderBottom: "1px solid #e8e8e8",
              display: "flex", flexDirection: "column",
              gap: isMobile ? "28px" : "140px",
            }}
          >
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", border: "1px solid #e8e8e8", borderRadius: "999px", padding: "5px 14px", backgroundColor: "#fbf9f7" }}>
                <span style={{ fontSize: "12px", fontWeight: 500, color: "rgba(0,0,0,0.45)" }}>Features</span>
              </div>
            </div>

            <div style={{
              display: "flex",
              flexDirection: isMobile ? "column" : "row",
              alignItems: isMobile ? "flex-start" : "flex-end",
              justifyContent: "space-between",
              gap: isMobile ? "16px" : "40px",
            }}>
              <h2 style={{ margin: 0, fontSize: isMobile ? "30px" : "52px", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.03em", maxWidth: "620px" }}>
                <span style={{ color: "#0d0d0d" }}>Built for how tuition</span>
                <br />
                <span style={{ color: "rgba(13,13,13,0.3)" }}>centres actually work.</span>
              </h2>
              <p style={{
                margin: 0, fontSize: isMobile ? "14px" : "18px", lineHeight: 1.65,
                color: "rgba(0,0,0,0.5)", fontWeight: 400,
                maxWidth: isMobile ? "100%" : "480px",
                textAlign: isMobile ? "left" : "right", flexShrink: 0,
              }}>
                Students, teachers, attendance, payments, and parent communication. All managed together, without spreadsheets or WhatsApp chains.
              </p>
            </div>
          </motion.div>

          {/* Feature rows */}
          {features.map((feature, index) => (
            <FeatureRow key={feature.eyebrow} feature={feature} index={index} isMobile={isMobile} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
