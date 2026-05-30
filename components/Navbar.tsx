'use client';

import { useState } from 'react';

const navLinks = [
  { name: 'Features', href: '#features' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'FAQ', href: '#faq' },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: 'transparent',
      }}
    >
      {/* ── max-width container ── */}
      <div
        className="mx-auto px-2 md:px-2"
        style={{
          maxWidth: '1380px',
        }}
      >
        {/* ── content (no card, floats on hero white) ── */}
        <div
          style={{
            padding: '0 24px',
          }}
        >
          {/* ── desktop row ── */}
          <div
            style={{
              height: '64px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            {/* Logo */}
            <a href="/" style={{ textDecoration: 'none', flexShrink: 0 }}>
              <span
                style={{
                  fontSize: '18px',
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  lineHeight: 1,
                }}
              >
                <span style={{ color: '#15191E' }}>Tuition</span>
                <span style={{ color: '#FF5900' }}>Space</span>
              </span>
            </a>

            {/* Nav links — centred (hidden on mobile) */}
            <nav
              className="hidden lg:flex"
              style={{ alignItems: 'center', gap: '32px' }}
            >
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  style={{
                    fontSize: '14px',
                    fontWeight: 500,
                    color: '#60646C',
                    textDecoration: 'none',
                    transition: 'color 120ms',
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLElement).style.color = '#15191E')
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLElement).style.color = '#60646C')
                  }
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Right CTAs (hidden on mobile) */}
            <div
              className="hidden lg:flex"
              style={{ alignItems: 'center', gap: '20px' }}
            >
              <a
                href="https://app.tuitionspace.co/login"
                style={{
                  fontSize: '14px',
                  fontWeight: 500,
                  color: '#60646C',
                  textDecoration: 'none',
                  transition: 'color 120ms',
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.color = '#15191E')
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.color = '#60646C')
                }
              >
                Sign in
              </a>
              <a
                href="https://app.tuitionspace.co/signup"
                style={{
                  fontSize: '13px',
                  fontWeight: 600,
                  color: '#FFFFFF',
                  backgroundColor: '#ec6c36',
                  padding: '9px 20px',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  transition: 'opacity 120ms',
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.opacity = '0.88')
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.opacity = '1')
                }
              >
                Start free trial
              </a>
            </div>

            {/* Mobile hamburger */}
            <button
              className="lg:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              style={{
                background: 'none',
                border: 'none',
                padding: '6px',
                cursor: 'pointer',
                color: '#15191E',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
              >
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
          </div>

          {/* ── mobile menu ── */}
          <div
            style={{
              overflow: 'hidden',
              maxHeight: mobileOpen ? '320px' : '0px',
              opacity: mobileOpen ? 1 : 0,
              transition: 'max-height 300ms ease, opacity 250ms ease',
              borderTop: mobileOpen ? '1px solid #E6E6EC' : '1px solid transparent',
            }}
          >
            <div style={{ padding: '16px 0 20px' }}>
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    display: 'block',
                    padding: '10px 4px',
                    fontSize: '15px',
                    fontWeight: 500,
                    color: '#60646C',
                    textDecoration: 'none',
                  }}
                >
                  {link.name}
                </a>
              ))}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                  marginTop: '12px',
                  paddingTop: '12px',
                  borderTop: '1px solid #E6E6EC',
                }}
              >
                <a
                  href="https://app.tuitionspace.co/login"
                  onClick={() => setMobileOpen(false)}
                  style={{
                    display: 'block',
                    textAlign: 'center',
                    padding: '11px',
                    fontSize: '14px',
                    fontWeight: 500,
                    color: '#15191E',
                    textDecoration: 'none',
                    border: '1px solid #E6E6EC',
                    borderRadius: '8px',
                  }}
                >
                  Sign in
                </a>
                <a
                  href="https://app.tuitionspace.co/signup"
                  onClick={() => setMobileOpen(false)}
                  style={{
                    display: 'block',
                    textAlign: 'center',
                    padding: '11px',
                    fontSize: '14px',
                    fontWeight: 600,
                    color: '#FFFFFF',
                    backgroundColor: '#FF5900',
                    textDecoration: 'none',
                    borderRadius: '8px',
                  }}
                >
                  Start free trial
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
