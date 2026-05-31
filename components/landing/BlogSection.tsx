"use client";

import { motion } from "motion/react";

const ease: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

const GRAIN_URL = `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`;

const articles = [
  {
    date: "May 12, 2025",
    category: "Operations",
    title: "How to cut admin time in half at your tuition centre",
    description:
      "Most tuition centre owners spend 10+ hours a week on admin. Here's how switching to digital registers, auto-invoicing, and a parent portal can give that time back.",
    image: "/dashboard.png",
    imageAlt: "Tuition centre admin dashboard",
    href: "#",
  },
  {
    date: "Apr 28, 2025",
    category: "Payments",
    title: "Why chasing unpaid invoices is costing you more than you think",
    description:
      "Late payments aren't just a cash flow problem. They're a relationship problem. We break down the real cost and how automation changes the dynamic.",
    image: "/attendance.png",
    imageAlt: "Invoice and payment tracking",
    href: "#",
  },
  {
    date: "Apr 5, 2025",
    category: "Growth",
    title: "From solo tutor to multi-teacher centre: what changes and what doesn't",
    description:
      "Scaling from one teacher to five sounds exciting until the complexity hits. Here's what to expect operationally and how to stay in control.",
    image: "/dashboard.png",
    imageAlt: "Multi-teacher management",
    href: "#",
  },
];

const ArticleCard = ({
  article,
  isLast,
}: {
  article: (typeof articles)[0];
  isLast: boolean;
}) => (
  <a
    href={article.href}
    style={{
      flex: 1,
      display: "flex",
      flexDirection: "column",
      borderRight: isLast ? "none" : "1px solid #e8e8e8",
      textDecoration: "none",
      color: "inherit",
      transition: "background-color 0.2s ease",
    }}
    onMouseEnter={(e) =>
      ((e.currentTarget as HTMLElement).style.backgroundColor = "#fafafa")
    }
    onMouseLeave={(e) =>
      ((e.currentTarget as HTMLElement).style.backgroundColor = "transparent")
    }
  >
    {/* Meta row */}
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        padding: "28px 32px 20px",
      }}
    >
      <span
        style={{
          fontSize: "12px",
          color: "rgba(0,0,0,0.4)",
          fontWeight: 400,
        }}
      >
        {article.date}
      </span>
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          border: "1px solid #e8e8e8",
          borderRadius: "999px",
          padding: "3px 10px",
          backgroundColor: "#fbf9f7",
        }}
      >
        <span
          style={{
            fontSize: "11px",
            fontWeight: 500,
            color: "rgba(0,0,0,0.45)",
          }}
        >
          {article.category}
        </span>
      </div>
    </div>

    {/* Image */}
    <div
      style={{
        position: "relative",
        overflow: "hidden",
        aspectRatio: "16 / 9",
        margin: "0 32px",
        borderRadius: "8px",
        flexShrink: 0,
      }}
    >
      {/* Blurred bg */}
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
      {/* Grain */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: GRAIN_URL,
          backgroundRepeat: "repeat",
          backgroundSize: "200px 200px",
          opacity: 0.07,
          pointerEvents: "none",
          zIndex: 1,
        }}
      />
      {/* Tint */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(0,0,0,0.15)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />
      {/* Screenshot */}
      <img
        src={article.image}
        alt={article.imageAlt}
        style={{
          position: "relative",
          zIndex: 2,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
        }}
      />
    </div>

    {/* Content */}
    <div
      style={{
        padding: "24px 32px 32px",
        display: "flex",
        flexDirection: "column",
        flex: 1,
      }}
    >
      <h3
        style={{
          margin: "0 0 16px",
          fontSize: "20px",
          fontWeight: 600,
          lineHeight: 1.35,
          letterSpacing: "-0.015em",
          color: "#0d0d0d",
        }}
      >
        {article.title}
      </h3>
      <p
        style={{
          margin: "0 0 36px",
          fontSize: "13px",
          lineHeight: 1.65,
          color: "rgba(0,0,0,0.5)",
          fontWeight: 400,
          flex: 1,
        }}
      >
        {article.description}
      </p>

      {/* Read Article link */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          fontSize: "13px",
          fontWeight: 500,
          color: "#0d0d0d",
          borderBottom: "1px solid #0d0d0d",
          paddingBottom: "2px",
          width: "fit-content",
        }}
      >
        Read Article
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </div>
    </div>
  </a>
);

const BlogSection = () => {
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
          {/* Header */}
          <div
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
                  Blog
                </span>
              </div>
            </div>

            {/* h2 + subtext */}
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
                }}
              >
                <span style={{ color: "#0d0d0d" }}>Insights for</span>
                <br />
                <span style={{ color: "rgba(13,13,13,0.3)" }}>
                  tuition centres.
                </span>
              </h2>
              <p
                style={{
                  margin: 0,
                  fontSize: "18px",
                  lineHeight: 1.65,
                  color: "rgba(0,0,0,0.5)",
                  fontWeight: 400,
                  maxWidth: "420px",
                  textAlign: "right",
                  flexShrink: 0,
                  paddingTop: "6px",
                }}
              >
                Practical guides on running a smarter, more efficient tuition
                centre — from admin to growth.
              </p>
            </div>
          </div>

          {/* Article cards */}
          <div style={{ display: "flex" }}>
            {articles.map((article, i) => (
              <ArticleCard
                key={article.title}
                article={article}
                isLast={i === articles.length - 1}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BlogSection;
