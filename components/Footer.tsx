'use client';

const socialLinks = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="3.5" />
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'Twitter / X',
    href: 'https://x.com/',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
];

const navColumns = [
  {
    title: 'Product',
    links: [
      { text: 'Features', href: '#features' },
      { text: 'Pricing', href: '#pricing' },
      { text: 'FAQ', href: '#faq' },
    ],
  },
  {
    title: 'Platform',
    links: [
      { text: 'Students', href: '#' },
      { text: 'Attendance', href: '#' },
      { text: 'Payments', href: '#' },
      { text: 'Parents', href: '#' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { text: 'Blog', href: '#' },
      { text: 'Contact', href: '/contact' },
      { text: 'Book a Demo', href: 'https://calendly.com/barak-kuchai/30min', external: true },
    ],
  },
  {
    title: 'Legal',
    links: [
      { text: 'Privacy Policy', href: '/privacy' },
      { text: 'Terms of Service', href: '/terms' },
    ],
  },
];

const Footer = () => {
  return (
    <footer style={{ backgroundColor: '#000000', width: '100%' }}>
      <div style={{ maxWidth: '1380px', margin: '0 auto', padding: '72px 48px 0' }}>

        {/* ── Top section ── */}
        <div
          style={{
            display: 'flex',
            gap: '80px',
            paddingBottom: '64px',
          }}
        >
          {/* Left panel */}
          <div
            style={{
              width: '360px',
              flexShrink: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '32px',
            }}
          >
            {/* Logo */}
            <a href="/" style={{ textDecoration: 'none', display: 'inline-block' }}>
              <span
                style={{
                  fontSize: '17px',
                  fontWeight: 700,
                  letterSpacing: '-0.03em',
                  color: '#ffffff',
                }}
              >
                Tuition<span style={{ color: '#ec6c36' }}>Space</span>
              </span>
            </a>

            {/* Description + Heading */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <p
                style={{
                  margin: 0,
                  fontSize: '13px',
                  lineHeight: 1.65,
                  color: 'rgba(255,255,255,0.5)',
                  fontWeight: 400,
                }}
              >
                Manage students, track attendance, collect payments, and communicate with parents — all in one place.
              </p>
              <h2
                style={{
                  margin: 0,
                  fontSize: '38px',
                  fontWeight: 700,
                  lineHeight: 1.08,
                  letterSpacing: '-0.03em',
                }}
              >
                <span style={{ color: '#ffffff' }}>Run your centre</span>
                <br />
                <span style={{ color: 'rgba(255,255,255,0.3)' }}>the right way.</span>
              </h2>
            </div>

            {/* Social icons */}
            <div style={{ display: 'flex', gap: '8px' }}>
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  style={{
                    width: '36px',
                    height: '36px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid rgba(255,255,255,0.15)',
                    borderRadius: '8px',
                    color: '#ffffff',
                    textDecoration: 'none',
                    transition: 'border-color 0.15s ease, opacity 0.15s ease',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.4)';
                    (e.currentTarget as HTMLElement).style.opacity = '0.75';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.15)';
                    (e.currentTarget as HTMLElement).style.opacity = '1';
                  }}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Right: nav columns */}
          <div style={{ flex: 1, display: 'flex', gap: '40px' }}>
            {navColumns.map((col) => (
              <div key={col.title} style={{ flex: 1 }}>
                <h4
                  style={{
                    margin: '0 0 20px',
                    fontSize: '11px',
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: '#ffffff',
                  }}
                >
                  {col.title}
                </h4>
                <nav style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {col.links.map((link) => (
                    <a
                      key={link.text}
                      href={link.href}
                      target={'external' in link && link.external ? '_blank' : undefined}
                      rel={'external' in link && link.external ? 'noopener noreferrer' : undefined}
                      style={{
                        fontSize: '13px',
                        color: 'rgba(255,255,255,0.5)',
                        textDecoration: 'none',
                        transition: 'color 0.15s ease',
                      }}
                      onMouseEnter={(e) =>
                        ((e.currentTarget as HTMLElement).style.color = '#ffffff')
                      }
                      onMouseLeave={(e) =>
                        ((e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.5)')
                      }
                    >
                      {link.text}
                    </a>
                  ))}
                </nav>
              </div>
            ))}
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,0.1)',
            padding: '20px 0 28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
          }}
        >
          <p style={{ margin: 0, fontSize: '12px', color: 'rgba(255,255,255,0.35)' }}>
            © 2025 TuitionSpace. All rights reserved.
          </p>
          <nav style={{ display: 'flex', gap: '20px' }}>
            {[
              { text: 'Privacy', href: '/privacy' },
              { text: 'Terms', href: '/terms' },
            ].map((link) => (
              <a
                key={link.text}
                href={link.href}
                style={{
                  fontSize: '12px',
                  color: 'rgba(255,255,255,0.35)',
                  textDecoration: 'none',
                  transition: 'color 0.15s ease',
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.color = '#ffffff')
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.35)')
                }
              >
                {link.text}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
