"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useIsMobile } from "@/hooks/useIsMobile";

const faqs = [
  { question: "Do I need an existing CV?", answer: "No. You can upload or paste a CV, or build your Profile through guided questions. Both routes lead to the same reusable factual foundation." },
  { question: "Is Entryspaces only for people with little experience?", answer: "No. It adapts to school and college students, graduates, returners, career changers and experienced professionals pursuing progression or a different direction." },
  { question: "What is the Report and how is it different from the Protocol?", answer: "The Report compares your Profile and application materials against thousands of CVs and cover letters, and research across hiring, recruitment and career progression. It shows your Candidate Position (fit, evidence and experience for a target role) and your Application Quality (how well your current CV and cover letter present that case) separately. Protocol is generated from the Report: the prioritised, scheduled actions that move both forward." },
  { question: "Does Entryspaces invent experience or achievements?", answer: "Never. It can suggest stronger framing and ask for missing real detail, but employers, titles, dates, qualifications, responsibilities, achievements, metrics and experience must be confirmed by you." },
  { question: "Does Entryspaces find jobs or recruiters for me?", answer: "Entryspaces is not a job board or recruiter database. You add vacancies from public URLs. It can extract available advert information and provide manual employer-research routes. Automated verified contact discovery is not part of the launch product." },
  { question: "Can it tailor my application to a vacancy?", answer: "Yes. Entryspaces can create a separate vacancy-specific CV and cover letter by changing the presentation of confirmed evidence. It does not change factual employers, roles, dates, qualifications or numbers." },
  { question: "How much does Entryspaces cost?", answer: "Entryspaces is one membership at £14.99 per month. You build and confirm your initial Profile before subscribing, then the full workspace and AI preparation open after payment through Stripe." },
  { question: "Can Entryspaces guarantee an interview or job?", answer: "No honest product can. Entryspaces helps you understand your position, improve real evidence, create stronger applications and stay organised, but it does not predict or guarantee hiring outcomes." },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);
  const isMobile = useIsMobile();
  return (
    <section id="faq" style={{ background: "var(--bg-primary)", paddingTop: 32 }}>
      <div className="mx-auto px-2" style={{ maxWidth: 1380 }}>
        <div style={{ background: "var(--bg-card)", boxShadow: "0 0 0 1px rgba(255,255,255,0.08)", overflow: "hidden" }}>
          <div style={{ padding: isMobile ? "28px 20px" : "40px 48px", borderBottom: "1px solid var(--border)", display: "flex", flexDirection: "column", gap: isMobile ? 28 : 78 }}>
            <span className="section-label">Frequently asked questions</span>
            <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", alignItems: isMobile ? "flex-start" : "flex-end", justifyContent: "space-between", gap: isMobile ? 16 : 40 }}>
              <h2 style={{ margin: 0, maxWidth: 650, fontSize: isMobile ? 31 : 52, fontWeight: 700, lineHeight: 1.08, letterSpacing: 0, color: "var(--text-heading)", textWrap: "balance" }}>Questions, answered plainly.</h2>
              <p style={{ margin: 0, maxWidth: 390, fontSize: isMobile ? 14 : 16, lineHeight: 1.68, color: "var(--text-body)", textAlign: isMobile ? "left" : "right", textWrap: "pretty" }}>What Entryspaces does, what it costs and what it never claims.</p>
            </div>
          </div>
          <div>
            {faqs.map((faq, index) => {
              const isOpen = open === index;
              return <div key={faq.question} style={{ borderTop: index ? "1px solid var(--border)" : "none" }}><button onClick={() => setOpen(isOpen ? null : index)} aria-expanded={isOpen} style={{ width: "100%", minHeight: 60, padding: isMobile ? "20px" : "24px 48px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20, background: "transparent", border: 0, color: "var(--text-heading)", cursor: "pointer", textAlign: "left", font: "inherit" }}><span style={{ fontSize: isMobile ? 15 : 17, fontWeight: 600, lineHeight: 1.4 }}>{faq.question}</span><motion.span animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }} style={{ width: 30, height: 30, borderRadius: 8, display: "grid", placeItems: "center", flexShrink: 0, background: "var(--bg-chip)", color: "var(--text-body)", fontSize: 20 }}>+</motion.span></button><AnimatePresence initial={false}>{isOpen && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }} style={{ overflow: "hidden" }}><p style={{ margin: 0, padding: isMobile ? "0 20px 22px" : "0 110px 26px 48px", maxWidth: 900, fontSize: 14, lineHeight: 1.7, color: "var(--text-body)", textWrap: "pretty" }}>{faq.answer}</p></motion.div>}</AnimatePresence></div>;
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
