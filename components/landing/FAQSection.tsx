"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const ease: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

const faqs = [
  {
    question: "Will this actually save me time, or is that just marketing?",
    answer:
      "Most centres tell us they save 2 to 4 hours per day within the first week. The biggest wins come from attendance (no more chasing teachers for registers) and payments, where subscriptions, invoicing, and the parent portal eliminate most of the back-and-forth. The time savings are real and they compound quickly.",
  },
  {
    question: "What's the difference between Solo and Centre?",
    answer:
      "Solo is for independent tutors managing up to 15 students on their own. You get everything, no teacher accounts needed. Centre is for centres with a team: every teacher gets their own login, marks their own registers, and you see it all live without asking anyone. Both plans include the full feature set: subscriptions, invoices, offline payments, parent portal, analytics, and messaging.",
  },
  {
    question: "What's included in the free trial?",
    answer:
      "Every new account gets 14 days of full access — no credit card required. You can try every feature on your plan, invite teachers, and add real student data. If you decide TuitionSpace isn't right for you, just cancel and you won't be charged a penny.",
  },
  {
    question: "How do teachers get access?",
    answer:
      "On the Centre plan, you invite teachers directly from your dashboard. They receive an email, set a password, and from that point they can log in and mark registers for their assigned classes. No extra setup, no technical knowledge needed.",
  },
  {
    question: "What happens when I hit 15 students on Solo?",
    answer:
      "You'll receive a notification before you hit the cap. Upgrading to Centre removes the student limit entirely. Your existing data, registers, and payment history carry over without any manual work.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Yes. All data is encrypted in transit and at rest. We follow GDPR requirements and industry-standard security practices. Your student and payment data is never shared with third parties.",
  },
  {
    question: "Is it worth paying annually instead of monthly?",
    answer:
      "Annual billing saves you 20% compared to month-to-month. That's roughly two months free. You can switch between billing cycles at any time from your account settings, so you're never locked in.",
  },
];

/* ── Accordion item ── */
const FAQItem = ({
  question,
  answer,
  isOpen,
  onToggle,
  isFirst,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  isFirst: boolean;
}) => (
  <div
    style={{
      borderTop: isFirst ? "none" : "1px solid #e8e8e8",
    }}
  >
    {/* Header */}
    <button
      onClick={onToggle}
      style={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "24px",
        padding: "36px 40px",
        backgroundColor: isOpen ? "#fafafa" : "#ffffff",
        border: "none",
        cursor: "pointer",
        textAlign: "left",
        transition: "background-color 0.2s ease",
      }}
    >
      <span
        style={{
          fontSize: "14px",
          fontWeight: 500,
          color: "#0d0d0d",
          lineHeight: 1.45,
        }}
      >
        {question}
      </span>

      {/* Plus / × icon */}
      <div
        style={{
          width: "20px",
          height: "20px",
          flexShrink: 0,
          position: "relative",
          transform: isOpen ? "rotate(45deg)" : "none",
          transition: "transform 0.25s ease",
        }}
      >
        {/* Horizontal bar */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: 0,
            right: 0,
            height: "1.5px",
            backgroundColor: "#0d0d0d",
            transform: "translateY(-50%)",
          }}
        />
        {/* Vertical bar */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: 0,
            bottom: 0,
            width: "1.5px",
            backgroundColor: "#0d0d0d",
            transform: "translateX(-50%)",
          }}
        />
      </div>
    </button>

    {/* Answer */}
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          key="answer"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.28, ease }}
          style={{ overflow: "hidden", backgroundColor: "#ffffff" }}
        >
          <div
            style={{
              borderTop: "1px solid #e8e8e8",
              padding: "28px 40px 40px",
            }}
          >
            <p
              style={{
                margin: 0,
                fontSize: "14px",
                lineHeight: 1.7,
                color: "rgba(0,0,0,0.5)",
                fontWeight: 400,
              }}
            >
              {answer}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

/* ── Main component ── */
const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(1);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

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
            display: "flex",
          }}
        >
          {/* ── Left panel ── */}
          <div
            style={{
              width: "45%",
              flexShrink: 0,
              borderRight: "1px solid #e8e8e8",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* Heading */}
            <div style={{ padding: "56px 48px 40px" }}>
              <h2
                style={{
                  margin: 0,
                  fontSize: "44px",
                  fontWeight: 700,
                  lineHeight: 1.1,
                  letterSpacing: "-0.03em",
                }}
              >
                <span style={{ color: "#0d0d0d" }}>Questions</span>
                <br />
                <span style={{ color: "rgba(13,13,13,0.3)" }}>
                  answered.
                </span>
              </h2>
            </div>

            {/* Support card */}
            <div style={{ padding: "0 32px 48px", marginTop: "auto" }}>
              <div
                style={{
                  backgroundColor: "#fafafa",
                  border: "1px solid #e8e8e8",
                  borderRadius: "12px",
                  overflow: "hidden",
                }}
              >
                {/* Card body */}
                <div
                  style={{
                    padding: "24px",
                    display: "flex",
                    gap: "16px",
                    alignItems: "flex-start",
                  }}
                >
                  {/* Avatar + dot */}
                  <div style={{ position: "relative", flexShrink: 0 }}>
                    <div
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "50%",
                        backgroundColor: "#E8D5FF",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "11px",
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
                        backgroundColor: "#ec6c36",
                        border: "2px solid #fafafa",
                      }}
                    />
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
                      Need help?
                    </div>
                    <div
                      style={{
                        fontSize: "12px",
                        color: "rgba(0,0,0,0.45)",
                        lineHeight: 1.55,
                      }}
                    >
                      Talk to our team and we'll help you choose the right plan.
                    </div>
                  </div>
                </div>

                {/* CTA button */}
                <a
                  href="https://calendly.com/barak-kuchai/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "100%",
                    padding: "14px 20px",
                    backgroundColor: "#0d0d0d",
                    color: "#ffffff",
                    fontSize: "13px",
                    fontWeight: 500,
                    textDecoration: "none",
                    borderTop: "1px solid #e8e8e8",
                    transition: "opacity 0.15s ease",
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLElement).style.opacity = "0.8")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLElement).style.opacity = "1")
                  }
                >
                  Chat with Support
                </a>
              </div>
            </div>
          </div>

          {/* ── Right panel: accordion ── */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
            {faqs.map((faq, i) => (
              <FAQItem
                key={faq.question}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === i}
                onToggle={() => toggle(i)}
                isFirst={i === 0}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
