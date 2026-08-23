"use client";

import { useState } from "react";
import Link from "next/link";
import { APP_SIGN_IN_URL, APP_SIGN_UP_URL } from "@/lib/links";

const navLinks = [
  { name: "How it works", href: "#how-it-works" },
  { name: "Who it helps", href: "#who-its-for" },
  { name: "Pricing", href: "#pricing" },
  { name: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <header style={{ position: "fixed", inset: "0 0 auto", zIndex: 1000, height: 60, background: "rgba(1,1,2,0.88)", borderBottom: "1px solid var(--border)", backdropFilter: "blur(18px)", WebkitBackdropFilter: "blur(18px)" }}>
      <div style={{ maxWidth: 1380, height: "100%", margin: "0 auto", padding: "0 18px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Link href="/" aria-label="Entryspaces home" style={{ minHeight: 44, display: "inline-flex", alignItems: "center", gap: 9, color: "var(--text-heading)", textDecoration: "none", fontSize: 17, fontWeight: 750, letterSpacing: 0 }}>
          <img src="/Branding/es-logo-transparent.png" alt="" width={26} height={26} style={{ display: "block" }} />
          ENTRYSPACES
        </Link>
        <nav className="navbar-desktop" aria-label="Primary" style={{ alignItems: "center", gap: 28 }}>
          {navLinks.map((link) => <a key={link.name} href={link.href} style={{ minHeight: 44, display: "inline-flex", alignItems: "center", fontSize: 13, fontWeight: 500, color: "var(--text-body)", textDecoration: "none" }}>{link.name}</a>)}
        </nav>
        <div className="navbar-desktop" style={{ alignItems: "center", gap: 9 }}>
          <a href={APP_SIGN_IN_URL} className="shine-btn-secondary" style={{ minHeight: 40, display: "inline-flex", alignItems: "center", padding: "9px 15px", borderRadius: 7, color: "var(--text-heading)", background: "var(--bg-elevated)", boxShadow: "0 0 0 1px rgba(255,255,255,0.08)", textDecoration: "none", fontSize: 13, fontWeight: 500 }}>Sign in</a>
          <a href={APP_SIGN_UP_URL} className="shine-btn" style={{ minHeight: 40, display: "inline-flex", alignItems: "center", padding: "9px 16px", borderRadius: 7, color: "#fff", background: "var(--btn-primary)", textDecoration: "none", fontSize: 13, fontWeight: 600 }}>Build my profile</a>
        </div>
        <button className="navbar-burger" onClick={() => setMobileOpen((value) => !value)} aria-label="Toggle navigation" aria-expanded={mobileOpen} style={{ width: 44, height: 44, alignItems: "center", justifyContent: "center", color: "var(--text-heading)", background: "transparent", border: 0, cursor: "pointer" }}>
          <span style={{ display: "grid", gap: 5 }}>{[0, 1, 2].map((line) => <span key={line} style={{ display: "block", width: 20, height: 1, background: "currentColor" }} />)}</span>
        </button>
      </div>
      {mobileOpen && <div className="navbar-mobile-menu" style={{ background: "var(--bg-card)", borderBottom: "1px solid var(--border)", padding: "12px 20px 20px" }}><nav aria-label="Mobile" style={{ display: "flex", flexDirection: "column" }}>{navLinks.map((link) => <a key={link.name} href={link.href} onClick={() => setMobileOpen(false)} style={{ minHeight: 44, display: "flex", alignItems: "center", color: "var(--text-body)", fontSize: 14, textDecoration: "none" }}>{link.name}</a>)}</nav><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 12, paddingTop: 16, borderTop: "1px solid var(--border)" }}><a href={APP_SIGN_IN_URL} className="shine-btn-secondary" style={{ minHeight: 44, display: "grid", placeItems: "center", borderRadius: 7, background: "var(--bg-elevated)", boxShadow: "0 0 0 1px rgba(255,255,255,0.08)", color: "var(--text-heading)", textDecoration: "none", fontSize: 13 }}>Sign in</a><a href={APP_SIGN_UP_URL} className="shine-btn" style={{ minHeight: 44, display: "grid", placeItems: "center", borderRadius: 7, background: "var(--btn-primary)", color: "#fff", textDecoration: "none", fontSize: 13, fontWeight: 600 }}>Build my profile</a></div></div>}
    </header>
  );
}
