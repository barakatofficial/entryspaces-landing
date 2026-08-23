"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useIsMobile } from "@/hooks/useIsMobile";
import { faqs } from "@/lib/faq";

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
