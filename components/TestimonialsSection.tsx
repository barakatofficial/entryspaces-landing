"use client";

import { motion } from "motion/react";
import { useIsMobile } from "@/hooks/useIsMobile";

const ease: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

const Star = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="#ff5900">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

const VerifiedBadge = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path
      d="M13.116 5.426C12.881 5.18 12.637 4.926 12.545 4.703C12.46 4.499 12.455 4.16 12.45 3.832C12.441 3.222 12.431 2.531 11.95 2.05C11.469 1.569 10.778 1.559 10.168 1.55C9.84 1.545 9.501 1.54 9.297 1.455C9.074 1.363 8.82 1.119 8.574 0.884C8.143 0.469 7.652 0 7 0C6.348 0 5.858 0.469 5.426 0.884C5.18 1.119 4.926 1.363 4.703 1.455C4.5 1.54 4.16 1.545 3.832 1.55C3.222 1.559 2.531 1.569 2.05 2.05C1.569 2.531 1.563 3.222 1.55 3.832C1.545 4.16 1.54 4.499 1.455 4.703C1.363 4.926 1.119 5.18 0.884 5.426C0.469 5.857 0 6.348 0 7C0 7.652 0.469 8.142 0.884 8.574C1.119 8.82 1.363 9.074 1.455 9.297C1.54 9.501 1.545 9.84 1.55 10.168C1.559 10.778 1.569 11.469 2.05 11.95C2.531 12.431 3.222 12.441 3.832 12.45C4.16 12.455 4.499 12.46 4.703 12.545C4.926 12.637 5.18 12.881 5.426 13.116C5.857 13.531 6.348 14 7 14C7.652 14 8.142 13.531 8.574 13.116C8.82 12.881 9.074 12.637 9.297 12.545C9.501 12.46 9.84 12.455 10.168 12.45C10.778 12.441 11.469 12.431 11.95 11.95C12.431 11.469 12.441 10.778 12.45 10.168C12.455 9.84 12.46 9.501 12.545 9.297C12.637 9.074 12.881 8.82 13.116 8.574C13.531 8.143 14 7.652 14 7C14 6.348 13.531 5.858 13.116 5.426ZM9.854 5.854L6.354 9.354C6.259 9.448 6.132 9.5 6 9.5C5.868 9.5 5.741 9.448 5.646 9.354L4.146 7.854C3.951 7.659 3.951 7.341 4.146 7.146C4.341 6.951 4.659 6.951 4.854 7.146L6 8.293L9.146 5.146C9.341 4.951 9.659 4.951 9.854 5.146C10.049 5.341 10.049 5.659 9.854 5.854Z"
      fill="rgb(78,166,237)"
    />
  </svg>
);

const Avatar = ({
  bg,
  initials,
  size = 40,
  border = false,
}: {
  bg: string;
  initials: string;
  size?: number;
  border?: boolean;
}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: "50%",
      backgroundColor: bg,
      border: border ? "2px solid #ffffff" : "none",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: size * 0.28,
      fontWeight: 600,
      color: "#15191E",
      flexShrink: 0,
    }}
  >
    {initials}
  </div>
);

const avatars = [
  { bg: "#E8D5FF", initials: "PM" },
  { bg: "#D5E8FF", initials: "SK" },
  { bg: "#D5FFE8", initials: "JO" },
  { bg: "#FFE8D5", initials: "FA" },
  { bg: "#FFD5E8", initials: "NB" },
];

const featuredTestimonial = {
  quote:
    "We replaced three spreadsheets and a WhatsApp group with TuitionSpace. Setup took a weekend. We haven't looked back since.",
  name: "Priya Mehta",
  role: "Director, Sunrise Tuition Centre",
  avatar: { bg: "#E8D5FF", initials: "PM" },
};

const cardTestimonials = [
  {
    name: "Sarah K.",
    role: "Owner, Brightside Tuition",
    avatar: { bg: "#D5E8FF", initials: "SK" },
    quote:
      "Attendance used to take ten minutes per class. Now teachers mark it in seconds and I see it live.",
  },
  {
    name: "James O.",
    role: "Manager, Apex Academy",
    avatar: { bg: "#D5FFE8", initials: "JO" },
    quote:
      "No more chasing parents with reminders — they log in and see their own balance. A huge time-saver.",
  },
  {
    name: "Fatima A.",
    role: "Lead Tutor, Scholar's Hub",
    avatar: { bg: "#FFE8D5", initials: "FA" },
    quote:
      "Parents comment on how professional the portal looks. It's changed how families perceive us.",
  },
  {
    name: "Daniel R.",
    role: "Director, Focus Learning",
    avatar: { bg: "#E8FFD5", initials: "DR" },
    quote:
      "We went from paper registers to fully digital in two days. The onboarding was genuinely painless.",
  },
  {
    name: "Nadia S.",
    role: "Owner, Meridian Tutors",
    avatar: { bg: "#FFD5FF", initials: "NS" },
    quote:
      "The reporting alone changed how I run things. I can see which classes are underperforming and act before students drop out.",
  },
  {
    name: "Tom B.",
    role: "Centre Head, EduFirst",
    avatar: { bg: "#D5F0FF", initials: "TB" },
    quote:
      "Our teachers were up and running in under an hour. The simplicity is exactly what we needed.",
  },
];

const stats = [
  {
    metric: "3+",
    unit: "Hours",
    title: "Saved per day.",
    desc: "Admin that used to eat your mornings gets handled automatically.",
  },
  {
    metric: "< 1",
    unit: "Day",
    title: "To get fully set up.",
    desc: "Most centres are up and running the same day they sign up.",
  },
  {
    metric: "4.9",
    unit: "/5",
    title: "Average rating.",
    desc: "Rated by centre owners and tutors who use it every day.",
  },
];

const TestimonialsSection = () => {
  const isMobile = useIsMobile();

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
          {/* Header */}
          <div
            style={{
              borderBottom: "1px solid #e8e8e8",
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
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "24px",
                flexWrap: "wrap",
              }}
            >
              <img
                src="/TuitionSpaceOrangeFull-TransparentBG.png"
                alt="TuitionSpace"
                style={{ height: "26px", width: "auto", display: "block" }}
              />
              <div
                style={{ display: "flex", alignItems: "center", gap: "12px" }}
              >
                <div style={{ display: "flex", alignItems: "center" }}>
                  {avatars.map((av, i) => (
                    <div
                      key={i}
                      style={{
                        marginLeft: i === 0 ? 0 : -10,
                        zIndex: avatars.length - i,
                        position: "relative",
                      }}
                    >
                      <Avatar
                        bg={av.bg}
                        initials={av.initials}
                        size={28}
                        border
                      />
                    </div>
                  ))}
                </div>
                <span
                  style={{
                    fontSize: "13px",
                    fontWeight: 500,
                    color: "#0d0d0d",
                  }}
                >
                  Rated <span style={{ color: "#ff5900" }}>4.9/5</span> by early
                  adopters
                </span>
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
                <span style={{ color: "#0d0d0d" }}>Real feedback.</span>
                <br />
                <span style={{ color: "rgba(13,13,13,0.3)" }}>
                  Real results.
                </span>
              </h2>
              <p
                style={{
                  margin: 0,
                  fontSize: isMobile ? "14px" : "18px",
                  lineHeight: 1.65,
                  color: "rgba(0,0,0,0.5)",
                  fontWeight: 400,
                  maxWidth: isMobile ? "100%" : "480px",
                  textAlign: isMobile ? "left" : "right",
                  flexShrink: 0,
                }}
              >
                From solo tutors to multi-teacher centres, here is what real
                users say after making the switch.
              </p>
            </motion.div>
          </div>

          {/* Split panel */}
          <div
            style={{
              display: "flex",
              flexDirection: isMobile ? "column" : "row",
              borderBottom: "1px solid #e8e8e8",
            }}
          >
            {/* Featured testimonial */}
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
                borderRight: isMobile ? "none" : "1px solid #e8e8e8",
                borderBottom: isMobile ? "1px solid #e8e8e8" : "none",
                gap: "28px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "24px",
                }}
              >
                <div style={{ display: "flex", gap: "3px" }}>
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} />
                  ))}
                </div>
                <p
                  style={{
                    margin: 0,
                    fontSize: isMobile ? "18px" : "22px",
                    lineHeight: 1.55,
                    color: "#0d0d0d",
                    fontWeight: 500,
                    letterSpacing: "-0.01em",
                  }}
                >
                  "{featuredTestimonial.quote}"
                </p>
              </div>
              <div
                style={{ display: "flex", alignItems: "center", gap: "14px" }}
              >
                <Avatar
                  bg={featuredTestimonial.avatar.bg}
                  initials={featuredTestimonial.avatar.initials}
                  size={44}
                />
                <div>
                  <div
                    style={{
                      fontSize: "14px",
                      fontWeight: 600,
                      color: "#0d0d0d",
                    }}
                  >
                    {featuredTestimonial.name}
                  </div>
                  <div
                    style={{
                      fontSize: "13px",
                      color: "rgba(0,0,0,0.45)",
                      marginTop: "2px",
                    }}
                  >
                    {featuredTestimonial.role}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* 6 cards grid */}
            <div
              style={{
                width: isMobile ? "100%" : "50%",
                backgroundColor: "#f7f5f2",
                padding: isMobile ? "20px" : "32px",
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gridTemplateRows: "auto",
                gap: isMobile ? "12px" : "16px",
              }}
            >
              {cardTestimonials.map((t, i) => (
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, ease, delay: i * 0.06 }}
                  style={{
                    background: "#ffffff",
                    border: "1px solid #e8e8e8",
                    borderRadius: "10px",
                    padding: isMobile ? "14px" : "20px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                    justifyContent: "space-between",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <Avatar
                      bg={t.avatar.bg}
                      initials={t.avatar.initials}
                      size={isMobile ? 28 : 34}
                    />
                    <div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "4px",
                        }}
                      >
                        <span
                          style={{
                            fontSize: isMobile ? "11px" : "12px",
                            fontWeight: 600,
                            color: "#0d0d0d",
                          }}
                        >
                          {t.name}
                        </span>
                        <VerifiedBadge />
                      </div>
                      <span
                        style={{
                          fontSize: "10px",
                          color: "rgba(0,0,0,0.4)",
                          fontWeight: 400,
                        }}
                      >
                        {t.role}
                      </span>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "2px" }}>
                    {[0, 1, 2, 3, 4].map((j) => (
                      <Star key={j} />
                    ))}
                  </div>
                  <p
                    style={{
                      margin: 0,
                      fontSize: isMobile ? "11px" : "12px",
                      lineHeight: 1.65,
                      color: "rgba(0,0,0,0.5)",
                      fontWeight: 400,
                    }}
                  >
                    "{t.quote}"
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Stats row */}
          <div
            style={{
              display: "flex",
              flexDirection: isMobile ? "column" : "row",
            }}
          >
            {stats.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease, delay: i * 0.1 }}
                style={{
                  flex: 1,
                  borderLeft:
                    !isMobile && i === 0 ? "none" : "1px solid #e8e8e8",
                  borderTop: isMobile && i > 0 ? "1px solid #e8e8e8" : "none",
                  padding: isMobile ? "28px 20px" : "48px 40px",
                  display: "flex",
                  flexDirection: isMobile ? "row" : "column",
                  alignItems: isMobile ? "center" : "flex-start",
                  justifyContent: isMobile ? "space-between" : "flex-start",
                  gap: isMobile ? "16px" : "40px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    gap: "4px",
                  }}
                >
                  <span
                    style={{
                      fontSize: isMobile ? "32px" : "40px",
                      fontWeight: 500,
                      color: "#0d0d0d",
                      lineHeight: 1,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {s.metric}
                  </span>
                  <span
                    style={{
                      fontSize: "14px",
                      fontWeight: 500,
                      color: "rgba(0,0,0,0.4)",
                    }}
                  >
                    {s.unit}
                  </span>
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                    textAlign: isMobile ? "right" : "left",
                  }}
                >
                  <h3
                    style={{
                      margin: 0,
                      fontSize: "15px",
                      fontWeight: 600,
                      color: "#0d0d0d",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {s.title}
                  </h3>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "13px",
                      lineHeight: 1.6,
                      color: "rgba(0,0,0,0.45)",
                    }}
                  >
                    {s.desc}
                  </p>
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
