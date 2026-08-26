"use client";

import { motion } from "motion/react";
import { useIsMobile } from "@/hooks/useIsMobile";
import { APP_SIGN_UP_URL, SPECIAL_OFFER_PRICE, STANDARD_PRICE } from "@/lib/links";

const ease: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

const included = ["Career profile and role-specific assessment", "Professional, editable CV and cover letter", "Candidate and application improvement plan", "Daily Protocol and progress tracking", "Vacancy and application workspace", "Tailored interview preparation", "PDF exports", "One reusable profile across every role"];

const setup = ["Create your account", "Choose a role or direction", "Upload a CV or use the guided no-CV Profile", "Review and confirm your starting information", "Subscribe before Entryspaces prepares the full workspace"];

export default function PricingSection() {
  const isMobile = useIsMobile();
  return (
    <section id="pricing" style={{ background: "var(--bg-primary)", paddingTop: 32 }}>
      <div className="mx-auto px-2" style={{ maxWidth: 1380 }}>
        <div style={{ background: "var(--bg-card)", boxShadow: "0 0 0 1px rgba(255,255,255,0.08)", overflow: "hidden" }}>
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, ease }} style={{ padding: isMobile ? "28px 20px" : "40px 48px", borderBottom: "1px solid var(--border)", display: "flex", flexDirection: "column", gap: isMobile ? 28 : 88 }}>
            <span className="section-label">Simple pricing</span>
            <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", alignItems: isMobile ? "flex-start" : "flex-end", justifyContent: "space-between", gap: isMobile ? 16 : 40 }}>
              <h2 style={{ margin: 0, maxWidth: 650, fontSize: isMobile ? 31 : 52, fontWeight: 700, lineHeight: 1.08, letterSpacing: 0, color: "var(--text-heading)", textWrap: "balance" }}>One membership. <span style={{ color: "var(--text-muted)" }}>No feature tiers.</span></h2>
              <p style={{ margin: 0, maxWidth: 400, fontSize: isMobile ? 14 : 16, lineHeight: 1.68, color: "var(--text-body)", textAlign: isMobile ? "left" : "right", textWrap: "pretty" }}>Build your Profile first. Open the complete workspace for {SPECIAL_OFFER_PRICE} a month, the current special offer.</p>
            </div>
          </motion.div>

          <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row" }}>
            <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, ease }} style={{ width: isMobile ? "100%" : "44%", padding: isMobile ? "36px 20px" : "56px 52px", borderRight: isMobile ? "none" : "1px solid var(--border)", borderBottom: isMobile ? "1px solid var(--border)" : "none", background: "var(--bg-elevated)" }}>
              <span style={{ display: "inline-flex", padding: "6px 11px", borderRadius: 999, background: "rgba(94,106,210,0.16)", color: "#c8ccff", fontSize: 11, fontWeight: 600, boxShadow: "0 0 0 1px rgba(94,106,210,0.24)" }}>Special offer</span>
              <div style={{ display: "flex", alignItems: "baseline", gap: 7, margin: "30px 0 4px" }}><strong style={{ fontSize: isMobile ? 48 : 62, lineHeight: 1, fontWeight: 650, letterSpacing: 0, color: "var(--btn-primary)", fontVariantNumeric: "tabular-nums" }}>{SPECIAL_OFFER_PRICE}</strong><span style={{ fontSize: 14, color: "var(--text-muted)" }}>/ month</span></div>
              <p style={{ margin: "0 0 20px", fontSize: 13, lineHeight: 1.5, color: "var(--text-muted)" }}>Standard price: <span style={{ textDecoration: "line-through", textDecorationColor: "var(--text-muted)" }}>{STANDARD_PRICE}</span> / month</p>
              <p style={{ margin: "0 0 30px", maxWidth: 420, fontSize: 14, lineHeight: 1.65, color: "var(--text-body)" }}>One connected workspace for planning your career and pursuing stronger applications.</p>
              <a href={APP_SIGN_UP_URL} className="shine-btn" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: 46, padding: "12px 22px", borderRadius: 8, background: "var(--btn-primary)", color: "#fff", textDecoration: "none", fontSize: 14, fontWeight: 600 }}>Build my profile</a>
              <p style={{ margin: "12px 0 0", fontSize: 11, lineHeight: 1.55, textAlign: "center", color: "var(--text-muted)" }}>{SPECIAL_OFFER_PRICE} billed monthly. Keep this price while continuously subscribed. Cancel anytime through Stripe.</p>
              <div style={{ marginTop: 42, paddingTop: 30, borderTop: "1px solid var(--border)" }}><p style={{ margin: "0 0 20px", fontSize: 13, lineHeight: 1.6, color: "var(--text-body)" }}>Create your profile first. Your subscription begins before Entryspaces prepares your assessment, materials and personalised workspace.</p><span style={{ display: "block", marginBottom: 20, fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-muted)" }}>Before payment</span><ol style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 13 }}>{setup.map((item, index) => <li key={item} style={{ display: "grid", gridTemplateColumns: "24px 1fr", gap: 10, alignItems: "start", fontSize: 13, lineHeight: 1.55, color: "var(--text-body)" }}><span style={{ display: "grid", placeItems: "center", width: 22, height: 22, borderRadius: 6, background: "var(--bg-chip)", color: "var(--text-heading)", fontSize: 10 }}>{index + 1}</span>{item}</li>)}</ol></div>
            </motion.div>

            <div style={{ width: isMobile ? "100%" : "56%", padding: isMobile ? "34px 20px" : "56px 58px" }}>
              <span style={{ display: "block", marginBottom: 28, fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-muted)" }}>Everything included</span>
              <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", columnGap: 38 }}>
                {included.map((item) => <div key={item} style={{ display: "flex", gap: 11, alignItems: "flex-start", padding: "15px 0", borderTop: "1px solid var(--border)", fontSize: 13, lineHeight: 1.55, color: "var(--text-body)", textWrap: "pretty" }}><span style={{ color: "var(--text-muted)", fontSize: 13 }}>✓</span>{item}</div>)}
              </div>
              <div style={{ marginTop: 34, padding: isMobile ? 22 : 28, background: "var(--bg-chip)", borderRadius: 8, boxShadow: "0 0 0 1px rgba(255,255,255,0.08)" }}><strong style={{ display: "block", marginBottom: 8, fontSize: 15, color: "var(--text-heading)" }}>After you subscribe</strong><p style={{ margin: 0, fontSize: 13, lineHeight: 1.65, color: "var(--text-body)", textWrap: "pretty" }}>Entryspaces prepares your Report, Protocol, CV, cover letter and first priorities, then opens the connected workspace.</p></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
