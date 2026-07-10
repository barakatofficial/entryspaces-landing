"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useIsMobile } from "@/hooks/useIsMobile";

const ease: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

const faqs = [
  {
    question: "Do I need an existing CV to use Entryspaces?",
    answer: "No. It is designed for people starting with little or nothing on paper. The guided flow helps you turn real experience into something stronger without needing a finished CV first.",
  },
  {
    question: "What if my experience feels too small or informal?",
    answer: "That is exactly the use case. Entryspaces is meant to surface experience that traditional CV tools ignore, like family business help, caring, odd jobs, club roles, or small responsibilities that still show reliability, initiative, and real-world skills.",
  },
  {
    question: "Does it invent experience or make things up for me?",
    answer: "No. That is a hard rule in the product. Entryspaces suggests framing, wording, and structure, but the facts are always meant to come from the user and be confirmed by them.",
  },
  {
    question: "How is this different from a normal AI resume builder?",
    answer: "Most resume tools stop at generating a document. Entryspaces also focuses on who to contact, how to reach them, and what to do for different job types after the CV is ready.",
  },
  {
    question: "Who is this best for?",
    answer: "It is especially strong for UK job-seekers in entry-level, practical, blue-collar, and early-career white-collar roles, plus career changers and people returning to work.",
  },
  {
    question: "What is included in Free vs Pro?",
    answer: "Free is for building your profile and exploring the workflow. Pro unlocks the strongest AI-generated CVs and cover letters, interview prep, PDF export, and unlimited role work.",
  },
  {
    question: "Can this guarantee I will get hired?",
    answer: "No. It should make your materials stronger and your outreach smarter, but no honest tool can promise a job. The aim is better positioning, better access, and fewer applications disappearing into silence.",
  },
];

const FAQItem = ({ question, answer, isOpen, onToggle, isFirst }: {
  question: string; answer: string; isOpen: boolean; onToggle: () => void; isFirst: boolean;
}) => (
  <div style={{ borderTop: isFirst ? "none" : "1px solid var(--border)" }}>
    <button
      onClick={onToggle}
      style={{
        width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
        gap: "24px", padding: "28px 32px", backgroundColor: isOpen ? "var(--bg-elevated)" : "var(--bg-card)",
        border: "none", cursor: "pointer", textAlign: "left", transition: "background-color 0.2s ease",
      }}
    >
      <span style={{ fontSize: "14px", fontWeight: 500, color: "var(--text-heading)", lineHeight: 1.45 }}>
        {question}
      </span>
      <div style={{ width: "20px", height: "20px", flexShrink: 0, position: "relative", transform: isOpen ? "rotate(45deg)" : "none", transition: "transform 0.25s ease" }}>
        <div style={{ position: "absolute", top: "50%", left: 0, right: 0, height: "1.5px", backgroundColor: "var(--text-heading)", transform: "translateY(-50%)" }} />
        <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: "1.5px", backgroundColor: "var(--text-heading)", transform: "translateX(-50%)" }} />
      </div>
    </button>
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          key="answer"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.28, ease }}
          style={{ overflow: "hidden", backgroundColor: "var(--bg-card)" }}
        >
          <div style={{ borderTop: "1px solid var(--border)", padding: "24px 32px 36px" }}>
            <p style={{ margin: 0, fontSize: "14px", lineHeight: 1.7, color: "var(--text-body)", fontWeight: 400 }}>
              {answer}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(1);
  const isMobile = useIsMobile();
  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  const supportCard = (
    <div style={{ padding: isMobile ? "24px 20px" : "0 32px 48px", marginTop: isMobile ? 0 : "auto" }}>
      <div style={{ backgroundColor: "var(--bg-elevated)", border: "1px solid var(--border)", borderRadius: "12px", overflow: "hidden" }}>
        <div style={{ padding: "24px", display: "flex", gap: "16px", alignItems: "flex-start" }}>
          <div style={{ position: "relative", flexShrink: 0 }}>
            <div style={{ width: "40px", height: "40px", borderRadius: "50%", backgroundColor: "#E8D5FF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: 600, color: "#15191E" }}>
              BK
            </div>
            <div style={{ position: "absolute", bottom: "1px", right: "1px", width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#5e6ad2", border: "2px solid #fafafa" }} />
          </div>
          <div>
            <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-heading)", marginBottom: "4px" }}>Need help?</div>
            <div style={{ fontSize: "12px", color: "var(--text-body)", lineHeight: 1.55 }}>Use the contact page and we can shape the next content pass around your audience.</div>
          </div>
        </div>
        <a
          href="/contact"
          style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", padding: "14px 20px", backgroundColor: "#010102", color: "#ffffff", fontSize: "13px", fontWeight: 500, textDecoration: "none", borderTop: "1px solid var(--border)", transition: "opacity 0.15s ease" }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.opacity = "0.8")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.opacity = "1")}
        >
          Contact us
        </a>
      </div>
    </div>
  );

  return (
    <section id="faq" style={{ background: "var(--bg-primary)", paddingTop: "32px" }}>
      <div className="mx-auto px-2 md:px-2" style={{ maxWidth: "1380px" }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease }}
          style={{
            background: "var(--bg-card)", border: "1px solid var(--border)", overflow: "hidden",
            display: "flex", flexDirection: isMobile ? "column" : "row",
          }}
        >
          {/* Left panel */}
          <div style={{
            width: isMobile ? "100%" : "45%",
            flexShrink: 0,
            borderRight: isMobile ? "none" : "1px solid var(--border)",
            borderBottom: isMobile ? "1px solid var(--border)" : "none",
            display: "flex", flexDirection: "column",
          }}>
            <div style={{ padding: isMobile ? "28px 20px 24px" : "56px 48px 40px" }}>
              <h2 style={{ margin: 0, fontSize: isMobile ? "30px" : "44px", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.03em" }}>
                <span style={{ color: "var(--text-heading)" }}>Questions</span>
                <br />
                <span style={{ color: "rgba(245,247,250,0.34)" }}>answered.</span>
              </h2>
            </div>
            {!isMobile && supportCard}
          </div>

          {/* Right panel: accordion */}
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

          {/* Support card below accordion on mobile */}
          {isMobile && supportCard}
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
