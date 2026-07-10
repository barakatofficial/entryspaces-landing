'use client';

import React, { useState, useEffect } from 'react';

const navLinks = [
  { name: 'Features', href: '#features' },
  { name: 'Who It Helps', href: '#who-its-for' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'FAQ', href: '#faq' },
  { name: 'Contact', href: '/contact' },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith('#')) return;
    e.preventDefault();
    const el = document.getElementById(href.slice(1));
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setMobileOpen(false);
  };

  return (
    <header style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50, backgroundColor: 'rgba(1,1,2,0.86)', backdropFilter: 'blur(18px)', borderBottom: '1px solid var(--border)' }}>
      <div style={{ width: '100%', padding: '0 20px', boxSizing: 'border-box' }}>

        {/* ── Nav row ── */}
        <div style={{ height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '32px' }}>

          {/* Logo */}
          <a href="/" style={{ textDecoration: 'none', flexShrink: 0, display: 'flex', alignItems: 'center' }}>
            <span style={{ fontSize: '18px', fontWeight: 700, letterSpacing: '-0.03em', color: 'var(--text-heading)' }}>ENTRYSPACES</span>
          </a>

          {/* Left-aligned nav — desktop only */}
          {!isMobile && (
            <nav style={{ display: 'flex', alignItems: 'center', gap: '24px', flex: 1, justifyContent: 'flex-start' }}>
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-body)', textDecoration: 'none', transition: 'color 120ms', whiteSpace: 'nowrap' }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--text-heading)')}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--text-body)')}
                >
                  {link.name}
                </a>
              ))}
            </nav>
          )}

          {/* Right CTAs — desktop only */}
          {!isMobile && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '24px', flexShrink: 0 }}>
              <a
                href="/contact"
                style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-body)', textDecoration: 'none', transition: 'color 120ms', whiteSpace: 'nowrap' }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--text-heading)')}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--text-body)')}
              >
                Contact
              </a>
              <a
                href="/contact"
                className="shine-btn"
                style={{ fontSize: '13px', fontWeight: 600, color: '#ffffff', backgroundColor: '#5e6ad2', padding: '8px 18px', borderRadius: '6px', textDecoration: 'none', whiteSpace: 'nowrap' }}
              >
                Get started free
              </a>
            </div>
          )}

          {/* Hamburger — mobile only */}
          {isMobile && (
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              style={{ background: 'none', border: 'none', padding: '6px', cursor: 'pointer', color: 'var(--text-heading)', display: 'flex', alignItems: 'center' }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
                {mobileOpen ? (
                  <>
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </>
                ) : (
                  <>
                    <line x1="4" y1="7" x2="20" y2="7" />
                    <line x1="4" y1="12" x2="20" y2="12" />
                    <line x1="4" y1="17" x2="20" y2="17" />
                  </>
                )}
              </svg>
            </button>
          )}

        </div>

        {/* ── Mobile dropdown ── */}
        {isMobile && (
          <div style={{ overflow: 'hidden', maxHeight: mobileOpen ? '360px' : '0px', opacity: mobileOpen ? 1 : 0, transition: 'max-height 300ms ease, opacity 250ms ease', borderTop: mobileOpen ? '1px solid var(--border)' : '1px solid transparent' }}>
            <div style={{ padding: '16px 0 20px' }}>
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  style={{ display: 'block', padding: '10px 4px', fontSize: '14px', fontWeight: 500, color: 'var(--text-body)', textDecoration: 'none' }}
                >
                  {link.name}
                </a>
              ))}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '12px', paddingTop: '12px', borderTop: '1px solid var(--border)' }}>
                <a href="/contact" onClick={() => setMobileOpen(false)} className="shine-btn-secondary" style={{ display: 'block', textAlign: 'center', padding: '10px', fontSize: '13px', fontWeight: 500, color: 'var(--text-heading)', textDecoration: 'none', border: '1px solid var(--border)', borderRadius: '6px', backgroundColor: 'var(--bg-elevated)' }}>
                  Contact
                </a>
                <a href="/contact" onClick={() => setMobileOpen(false)} className="shine-btn" style={{ display: 'block', textAlign: 'center', padding: '10px', fontSize: '13px', fontWeight: 600, color: '#ffffff', backgroundColor: '#5e6ad2', textDecoration: 'none', borderRadius: '6px' }}>
                  Get started free
                </a>
              </div>
            </div>
          </div>
        )}

      </div>
    </header>
  );
};

export default Navbar;
