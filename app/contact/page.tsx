import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch about Entryspaces, membership, product access or partnerships.',
  alternates: { canonical: '/contact' },
  openGraph: {
    type: 'website',
    title: 'Contact Entryspaces',
    description: 'Get in touch about Entryspaces, membership, product access or partnerships.',
    siteName: 'Entryspaces',
    url: '/contact',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Entryspaces career planning and job application workspace' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Entryspaces',
    description: 'Get in touch about Entryspaces, membership, product access or partnerships.',
    images: ['/opengraph-image'],
  },
};

const channels = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
    label: 'Contact form',
    value: 'Ask about the product, membership, access or a potential partnership',
    href: '#contact-form',
  },
];

export default function ContactPage() {
  return (
    <div style={{ background: 'var(--bg-primary)', minHeight: '100vh' }}>
      <Navbar />

      <main style={{ paddingTop: '60px' }}>
        <div style={{ maxWidth: '1380px', margin: '0 auto', padding: '0 8px' }}>
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderTop: 'none' }}>

            {/* Page header */}
            <div style={{ padding: 'clamp(28px, 4vw, 56px) clamp(20px, 4vw, 48px) clamp(24px, 3vw, 48px)', borderBottom: '1px solid var(--border)' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', border: '1px solid var(--border)', borderRadius: '999px', padding: '5px 14px', backgroundColor: 'var(--bg-chip)', marginBottom: '32px' }}>
                <span style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text-muted)' }}>Contact</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '24px', flexWrap: 'wrap' }}>
                <h1 style={{ margin: 0, fontSize: 'clamp(28px, 5vw, 52px)', fontWeight: 700, lineHeight: 1.1, letterSpacing: 0 }}>
                  <span style={{ color: 'var(--text-heading)' }}>We would love</span>
                  <br />
                  <span style={{ color: 'var(--text-muted)' }}>to hear from you.</span>
                </h1>
                <p style={{ margin: 0, fontSize: 'clamp(14px, 2vw, 16px)', lineHeight: 1.65, color: 'var(--text-body)', maxWidth: '400px' }}>
                  Questions about the product, membership, access or partnerships are welcome.
                </p>
              </div>
            </div>

            {/* Split: info left, form right */}
            <div style={{ display: 'flex', flexWrap: 'wrap' }}>

              {/* Left — contact info */}
              <div style={{ width: 'clamp(280px, 35%, 420px)', borderRight: '1px solid var(--border)', padding: 'clamp(28px, 4vw, 64px) clamp(20px, 3vw, 48px)', display: 'flex', flexDirection: 'column', gap: '40px', boxSizing: 'border-box' }}>

                {/* Channels */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                  {channels.map((c, i) => (
                    <a
                      key={c.label}
                      href={c.href}
                      target={c.href.startsWith('http') ? '_blank' : undefined}
                      rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      style={{
                        display: 'flex', alignItems: 'flex-start', gap: '16px',
                        padding: '20px 0',
                        borderTop: i > 0 ? '1px solid var(--border)' : 'none',
                        textDecoration: 'none', color: 'inherit',
                      }}
                    >
                      <div style={{ width: '40px', height: '40px', borderRadius: '10px', border: '1px solid var(--border)', backgroundColor: 'var(--bg-chip)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-heading)', flexShrink: 0 }}>
                        {c.icon}
                      </div>
                      <div>
                        <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-heading)', marginBottom: '3px' }}>{c.label}</div>
                        <div style={{ fontSize: '13px', color: 'var(--text-body)', lineHeight: 1.5 }}>{c.value}</div>
                      </div>
                    </a>
                  ))}
                </div>

                {/* Demo CTA card */}
                <div style={{ backgroundColor: 'var(--bg-elevated)', borderRadius: '12px', padding: '28px 24px', border: '1px solid var(--border)' }}>
                  <div style={{ fontSize: '15px', fontWeight: 700, color: '#ffffff', lineHeight: 1.3, letterSpacing: 0, marginBottom: '10px' }}>
                    Need help getting started?
                  </div>
                  <p style={{ margin: '0 0 20px', fontSize: '13px', lineHeight: 1.6, color: 'var(--text-body)' }}>
                    Tell us what you are trying to do and where you are getting stuck. We will point you in the right direction.
                  </p>
                  <a
                    href="#contact-form"
                    style={{ display: 'block', textAlign: 'center', padding: '11px 16px', backgroundColor: '#5e6ad2', color: '#ffffff', fontSize: '13px', fontWeight: 600, textDecoration: 'none', borderRadius: '8px' }}
                  >
                    Send a message
                  </a>
                </div>

                {/* Response time */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#22c55e', flexShrink: 0, marginTop: '5px' }} />
                  <p style={{ margin: 0, fontSize: '13px', lineHeight: 1.6, color: 'var(--text-body)' }}>
                    We read every message and will reply as clearly as we can.
                  </p>
                </div>
              </div>

              {/* Right — form */}
              <div id="contact-form" style={{ flex: 1, minWidth: '280px' }}>
                <ContactForm />
              </div>
            </div>

          </div>

          <div style={{ paddingTop: '32px' }} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
