'use client';

import React, { useState, useEffect } from 'react';

const navLinks = [
  { name: 'Features', href: '#features' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'FAQ', href: '#faq' },
  { name: 'Blog', href: '/blog' },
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
    <header style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50, backgroundColor: '#ffffff', borderBottom: '1px solid #e8e8e8' }}>
      <div style={{ width: '100%', padding: '0 20px', boxSizing: 'border-box' }}>

        {/* ── Nav row ── */}
        <div style={{ height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '32px' }}>

          {/* Logo */}
          <a href="/" style={{ textDecoration: 'none', flexShrink: 0, display: 'flex', alignItems: 'center' }}>
            <img src="/TuitionSpaceOrangeFull-TransparentBG.png" alt="TuitionSpace" style={{ height: '26px', width: 'auto', display: 'block' }} />
          </a>

          {/* Left-aligned nav — desktop only */}
          {!isMobile && (
            <nav style={{ display: 'flex', alignItems: 'center', gap: '24px', flex: 1, justifyContent: 'flex-start' }}>
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  style={{ fontSize: '14px', fontWeight: 500, color: '#0d0d0d', textDecoration: 'none', transition: 'color 120ms', whiteSpace: 'nowrap' }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = 'rgba(0,0,0,0.5)')}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = '#0d0d0d')}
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
                href="https://app.tuitionspace.co/login"
                style={{ fontSize: '14px', fontWeight: 500, color: '#0d0d0d', textDecoration: 'none', transition: 'color 120ms', whiteSpace: 'nowrap' }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = 'rgba(0,0,0,0.5)')}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = '#0d0d0d')}
              >
                Sign in
              </a>
              <a
                href="https://calendly.com/barak-kuchai/30min"
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: '14px', fontWeight: 500, color: '#0d0d0d', textDecoration: 'none', transition: 'color 120ms', whiteSpace: 'nowrap' }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = 'rgba(0,0,0,0.5)')}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = 'rgba(0,0,0,0.5)')}
              >
                Book a Demo
              </a>
              <a
                href="https://app.tuitionspace.co/signup"
                style={{ fontSize: '13px', fontWeight: 600, color: '#ffffff', backgroundColor: '#ff5900', padding: '8px 18px', borderRadius: '6px', textDecoration: 'none', transition: 'opacity 120ms', whiteSpace: 'nowrap' }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.opacity = '0.85')}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.opacity = '1')}
              >
                Start free trial
              </a>
            </div>
          )}

          {/* Hamburger — mobile only */}
          {isMobile && (
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              style={{ background: 'none', border: 'none', padding: '6px', cursor: 'pointer', color: '#0d0d0d', display: 'flex', alignItems: 'center' }}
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
          <div style={{ overflow: 'hidden', maxHeight: mobileOpen ? '360px' : '0px', opacity: mobileOpen ? 1 : 0, transition: 'max-height 300ms ease, opacity 250ms ease', borderTop: mobileOpen ? '1px solid #e8e8e8' : '1px solid transparent' }}>
            <div style={{ padding: '16px 0 20px' }}>
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  style={{ display: 'block', padding: '10px 4px', fontSize: '14px', fontWeight: 500, color: 'rgba(0,0,0,0.5)', textDecoration: 'none' }}
                >
                  {link.name}
                </a>
              ))}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '12px', paddingTop: '12px', borderTop: '1px solid #e8e8e8' }}>
                <a href="https://app.tuitionspace.co/login" onClick={() => setMobileOpen(false)} style={{ display: 'block', textAlign: 'center', padding: '10px', fontSize: '13px', fontWeight: 500, color: '#0d0d0d', textDecoration: 'none', border: '1px solid #e8e8e8', borderRadius: '6px' }}>
                  Sign in
                </a>
                <a href="https://calendly.com/barak-kuchai/30min" target="_blank" rel="noopener noreferrer" onClick={() => setMobileOpen(false)} style={{ display: 'block', textAlign: 'center', padding: '10px', fontSize: '13px', fontWeight: 500, color: '#0d0d0d', textDecoration: 'none', border: '1px solid #e8e8e8', borderRadius: '6px' }}>
                  Book a Demo
                </a>
                <a href="https://app.tuitionspace.co/signup" onClick={() => setMobileOpen(false)} style={{ display: 'block', textAlign: 'center', padding: '10px', fontSize: '13px', fontWeight: 600, color: '#ffffff', backgroundColor: '#ff5900', textDecoration: 'none', borderRadius: '6px' }}>
                  Start free trial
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
