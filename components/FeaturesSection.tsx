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
    <div style={{ width: "18px", height: "18px", borderRadius: "50%", backgroundColor: "#5e6ad2", flexShrink: 0, marginTop: "2px", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 6L9 17l-5-5" />
      </svg>
    </div>
    <span style={{ fontSize: "14px", lineHeight: 1.55, color: "rgba(0,0,0,0.6)", fontWeight: 400 }}>{text}</span>
  </div>
);

const features = [
  {
    eyebrow: "Profile",
    headingDark: "Build once.",
    headingMuted: "Reuse everywhere.",
    body: "Your career profile becomes the source of truth for every CV, cover letter, outreach message, and interview prep pack you create.",
    link: "Get started free",
    bullets: [
      "Structured sections for experience, education, skills, credentials, projects, and achievements",
      "A short guided flow for people starting without a CV",
      "One profile reused across every role you target",
    ],
    image: "/students-v1.png",
    imageAlt: "Entryspaces profile workspace",
  },
  {
    eyebrow: "AI Writing",
    headingDark: "We write the CV.",
    headingMuted: "You confirm what's true.",
    body: "Entryspaces pulls out real evidence from small or informal experience and turns it into stronger, ATS-friendly bullet points without inventing anything.",
    link: "Get started free",
    bullets: [
      "Prompt chips that surface hidden experience like family business help, caring, clubs, and odd jobs",
      "Role-typical bullet suggestions and skill framing",
      "Metric prompts that ask you to confirm the real number instead of making one up",
    ],
    image: "/attendance-v1.png",
    imageAlt: "Entryspaces CV generation view",
  },
  {
    eyebrow: "Readiness",
    headingDark: "See where you stand.",
    headingMuted: "Then raise it.",
    body: "Every role gets a readiness diagnostic so you can see how strong your application is now and what to improve next if you want to stand out more.",
    link: "Get started free",
    bullets: [
      "Current score and potential score side by side",
      "Clear action items linked back to your profile",
      "Cost-guarded generation so the strongest materials are created once, not endlessly rerun",
    ],
    image: "/payments-v1.png",
    imageAlt: "Entryspaces readiness score",
  },
  {
    eyebrow: "Outreach",
    headingDark: "Most tools stop at a CV.",
    headingMuted: "This is where Entryspaces starts.",
    body: "The outreach engine adapts to the kind of job you want so you can walk in, call, message, get referred, or apply with more intent.",
    link: "Get started free",
    bullets: [
      "Nearby employers for local and frontline roles",
      "Hiring manager and recruiter discovery for office and corporate roles",
      "Live job listings, referrals, and editable outreach drafts in one place",
    ],
    image: "/teachers-v1.png",
    imageAlt: "Entryspaces outreach tools",
  },
  {
    eyebrow: "Truthfulness",
    headingDark: "Honest by design.",
    headingMuted: "Not honest by accident.",
    body: "Every part of the product is built around framing real facts better, not fabricating them. That is the promise and the constraint.",
    link: "Get started free",
    bullets: [
      "No invented employers, job titles, achievements, or metrics",
      "Suggest, then confirm: the user signs off on facts before materials are generated",
      "A stronger CV without the uneasy feeling that it is not really yours",
    ],
    image: "/parent-portal.png",
    imageAlt: "Entryspaces truthfulness workflow",
  },
  {
    eyebrow: "Interview Prep",
    headingDark: "Do the application.",
    headingMuted: "Then be ready for the call.",
    body: "Entryspaces also helps with the part after sending the CV: sharper pitches, likely questions, and employer-specific preparation.",
    link: "Get started free",
    bullets: [
      "Tailored pitch for the role you're targeting",
      "Likely interview questions with answer angles grounded in your own profile",
      "Employer research that helps you sound prepared instead of generic",
    ],
    image: "/class-detail-v1.png",
    imageAlt: "Entryspaces interview prep",
  },
  {
    eyebrow: "Who It's For",
    headingDark: "Built for people",
    headingMuted: "who do not fit the perfect-template mould.",
    body: "Entryspaces is especially strong for first jobs, career changes, return-to-work journeys, and practical roles where direct outreach matters.",
    link: "Get started free",
    bullets: [
      "Retail, hospitality, care, warehouse, trades, salons, and office support roles",
      "People with little, patchy, or informal experience",
      "Anyone who needs help getting in front of real decision-makers instead of applying into silence",
    ],
    image: "/dashbaord-v1.png",
    imageAlt: "Entryspaces job search workflow",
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
      <div style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#5e6ad2", marginBottom: "16px" }}>
        {feature.eyebrow}
      </div>
      <h3 style={{ margin: "0 0 14px", fontSize: isMobile ? "24px" : "32px", fontWeight: 600, lineHeight: 1.1, letterSpacing: "-0.03em" }}>
        <span style={{ color: "var(--text-heading)" }}>{feature.headingDark}</span>
        <br />
        <span style={{ color: "rgba(245,247,250,0.34)" }}>{feature.headingMuted}</span>
      </h3>
      <p style={{ margin: "0 0 16px", fontSize: isMobile ? "14px" : "15px", lineHeight: 1.65, color: "var(--text-body)", fontWeight: 400, maxWidth: isMobile ? "100%" : "400px" }}>
        {feature.body}
      </p>
      <a href="/contact" style={{ fontSize: "13px", fontWeight: 500, color: "var(--text-heading)", textDecoration: "underline", textUnderlineOffset: "3px", marginBottom: isMobile ? "24px" : "32px", display: "inline-block" }}>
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
      borderLeft: !isMobile && isEven ? "1px solid var(--border)" : "none",
      borderRight: !isMobile && !isEven ? "1px solid var(--border)" : "none",
      borderTop: isMobile ? "1px solid var(--border)" : "none",
    }}>
      <ImagePanel src={feature.image} alt={feature.imageAlt} isMobile={isMobile} />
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
        borderTop: index === 0 ? "none" : "1px solid var(--border)",
        minHeight: isMobile ? "auto" : "480px",
      }}
    >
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
    <section id="features" style={{ background: "var(--bg-primary)", paddingTop: "32px" }}>
      <div className="mx-auto px-2 md:px-2" style={{ maxWidth: "1380px" }}>
        <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", overflow: "hidden" }}>

          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease }}
            style={{
              padding: isMobile ? "28px 20px" : "40px 48px",
              borderBottom: "1px solid var(--border)",
              display: "flex", flexDirection: "column",
              gap: isMobile ? "28px" : "140px",
            }}
          >
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", border: "1px solid var(--border)", borderRadius: "999px", padding: "5px 14px", backgroundColor: "var(--bg-chip)" }}>
                <span style={{ fontSize: "12px", fontWeight: 500, color: "var(--text-muted)" }}>Features</span>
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
                <span style={{ color: "var(--text-heading)" }}>Built for how people</span>
                <br />
                <span style={{ color: "rgba(245,247,250,0.34)" }}>people actually get hired.</span>
              </h2>
              <p style={{
                margin: 0, fontSize: isMobile ? "14px" : "18px", lineHeight: 1.65,
                color: "var(--text-body)", fontWeight: 400,
                maxWidth: isMobile ? "100%" : "480px",
                textAlign: isMobile ? "left" : "right", flexShrink: 0,
              }}>
                One workspace for profile building, CV generation, readiness scoring, outreach, and interview prep, with truthfulness built into the flow.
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
