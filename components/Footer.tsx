"use client";

import { useIsMobile } from "@/hooks/useIsMobile";
import Link from "next/link";
import { APP_SIGN_IN_URL, APP_SIGN_UP_URL } from "@/lib/links";

const columns = [
  { title: "Product", links: [{ label: "How it works", href: "#how-it-works" }, { label: "Who it helps", href: "#who-its-for" }, { label: "Truth promise", href: "#truth" }, { label: "Pricing", href: "#pricing" }] },
  { title: "Workspace", links: [{ label: "Profile", href: "#how-it-works" }, { label: "Plan & Protocol", href: "#how-it-works" }, { label: "Applications", href: "#how-it-works" }, { label: "Interview preparation", href: "#how-it-works" }] },
  { title: "Entryspaces", links: [{ label: "Blog", href: "/blog" }, { label: "Contact", href: "/contact" }, { label: "Sign in", href: APP_SIGN_IN_URL }, { label: "Build my profile", href: APP_SIGN_UP_URL }] },
];

export default function Footer() {
  const isMobile = useIsMobile();
  return (
    <footer style={{ width: "100%", background: "#000" }}>
      <div style={{ maxWidth: 1380, margin: "0 auto", padding: isMobile ? "52px 20px 0" : "72px 48px 0" }}>
        <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", gap: isMobile ? 48 : 96, paddingBottom: isMobile ? 46 : 66 }}>
          <div style={{ width: isMobile ? "100%" : 420, flexShrink: 0 }}><Link href="/" style={{ minHeight: 40, display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 24, fontSize: 20, fontWeight: 750, letterSpacing: 0, color: "#fff", textDecoration: "none" }}><img src="/Branding/es-logo-transparent.png" alt="" width={28} height={28} style={{ display: "block" }} />ENTRYSPACES</Link><p style={{ margin: "0 0 28px", maxWidth: 390, fontSize: 14, lineHeight: 1.7, color: "rgba(255,255,255,0.56)", textWrap: "pretty" }}>Career planning and job applications, connected by one truthful Profile.</p><h2 style={{ margin: 0, maxWidth: 390, fontSize: isMobile ? 28 : 38, fontWeight: 700, lineHeight: 1.12, letterSpacing: 0, color: "#fff", textWrap: "balance" }}>One profile. <span style={{ color: "rgba(255,255,255,0.46)" }}>Every next move.</span></h2></div>
          <div style={{ flex: 1, display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(3, 1fr)", gap: isMobile ? "38px 22px" : 44 }}>{columns.map((column) => <div key={column.title}><h3 style={{ margin: "0 0 18px", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em", color: "#fff" }}>{column.title}</h3><nav style={{ display: "flex", flexDirection: "column", gap: 4 }}>{column.links.map((link) => <a key={link.label} href={link.href} style={{ minHeight: 40, display: "flex", alignItems: "center", fontSize: 13, color: "rgba(255,255,255,0.5)", textDecoration: "none" }}>{link.label}</a>)}</nav></div>)}</div>
        </div>
        <div style={{ padding: "22px 0 28px", borderTop: "1px solid rgba(255,255,255,0.1)", display: "flex", flexDirection: isMobile ? "column" : "row", justifyContent: "space-between", alignItems: isMobile ? "flex-start" : "center", gap: 12 }}>
          <p style={{ margin: 0, fontSize: 12, color: "rgba(255,255,255,0.35)" }}>© 2026 Kuchai Studio Ltd. All rights reserved.</p>
          <div style={{ display: "flex", gap: 18 }}>
            <Link href="/privacy" style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", textDecoration: "none" }}>Privacy Policy</Link>
            <Link href="/terms" style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", textDecoration: "none" }}>Terms of Service</Link>
          </div>
          <p style={{ margin: 0, fontSize: 12, color: "rgba(255,255,255,0.35)" }}>Truthful by design.</p>
        </div>
      </div>
    </footer>
  );
}
