"use client";

import { motion } from "motion/react";

const ease: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

const GRAIN_URL = `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`;

const CTARevealSection = () => {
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
          {/* ── Top: logo + CTA ── */}
          <div
            style={{
              padding: "88px 48px 72px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              borderBottom: "1px solid #e8e8e8",
            }}
          >
            {/* Logo */}
            <div style={{ marginBottom: "56px" }}>
              <span
                style={{
                  fontSize: "17px",
                  fontWeight: 700,
                  letterSpacing: "-0.03em",
                  color: "#0d0d0d",
                }}
              >
                Tuition<span style={{ color: "#ff5900" }}>Space</span>
              </span>
            </div>

            {/* Heading */}
            <h2
              style={{
                margin: "0 0 20px",
                fontSize: "60px",
                fontWeight: 700,
                lineHeight: 1.05,
                letterSpacing: "-0.035em",
                maxWidth: "620px",
              }}
            >
              <span style={{ color: "#0d0d0d" }}>Run your centre</span>
              <br />
              <span style={{ color: "rgba(13,13,13,0.3)" }}>the right way.</span>
            </h2>

            {/* Subtext */}
            <p
              style={{
                margin: "0 0 44px",
                fontSize: "16px",
                lineHeight: 1.65,
                color: "rgba(0,0,0,0.5)",
                fontWeight: 400,
                maxWidth: "420px",
              }}
            >
              Join centres already saving hours every week on attendance, payments, and teacher management. Start free. No card needed.
            </p>

            {/* Buttons */}
            <div
              style={{ display: "flex", gap: "10px", marginBottom: "20px" }}
            >
              <a
                href="https://app.tuitionspace.co/signup"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  padding: "14px 28px",
                  backgroundColor: "#0d0d0d",
                  color: "#ffffff",
                  fontSize: "13px",
                  fontWeight: 500,
                  textDecoration: "none",
                  transition: "opacity 0.15s ease",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.opacity = "0.8")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.opacity = "1")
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
                  padding: "14px 28px",
                  backgroundColor: "#fbf9f7",
                  color: "#0d0d0d",
                  fontSize: "13px",
                  fontWeight: 500,
                  textDecoration: "none",
                  border: "1px solid #e8e8e8",
                  transition: "background-color 0.15s ease",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.backgroundColor =
                    "#f0ede9")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.backgroundColor =
                    "#fbf9f7")
                }
              >
                Book a Demo
              </a>
            </div>

            {/* No credit card */}
            <p
              style={{
                margin: 0,
                fontSize: "12px",
                color: "rgba(0,0,0,0.35)",
                fontWeight: 400,
              }}
            >
              No credit card required
            </p>
          </div>

          {/* ── Bottom: dashboard screenshot ── */}
          <div
            style={{ position: "relative", overflow: "hidden", height: "680px" }}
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
            {/* Dark tint */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: "rgba(0,0,0,0.2)",
                pointerEvents: "none",
                zIndex: 1,
              }}
            />
            {/* Bottom fade */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "140px",
                background:
                  "linear-gradient(to bottom, transparent, rgba(0,0,0,0.5))",
                zIndex: 3,
                pointerEvents: "none",
              }}
            />
            {/* Screenshot */}
            <div
              style={{
                position: "relative",
                zIndex: 2,
                display: "flex",
                justifyContent: "center",
                padding: "48px 64px 0",
              }}
            >
              <img
                src="/dashboard.png"
                alt="TuitionSpace dashboard"
                style={{
                  width: "100%",
                  maxWidth: "1280px",
                  height: "auto",
                  display: "block",
                  borderRadius: "8px 8px 0 0",
                  boxShadow:
                    "0 -4px 48px rgba(0,0,0,0.4), 0 32px 64px rgba(0,0,0,0.3)",
                }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTARevealSection;
