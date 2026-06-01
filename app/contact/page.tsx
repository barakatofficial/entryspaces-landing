import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with the TuitionSpace team. Questions about pricing, features, or getting started — we read every message and reply fast.',
  alternates: { canonical: '/contact' },
  openGraph: {
    type: 'website',
    title: 'Contact TuitionSpace',
    description: 'Get in touch with the TuitionSpace team. Questions about pricing, features, or getting started — we read every message and reply fast.',
    url: 'https://tuitionspace.co/contact',
    siteName: 'TuitionSpace',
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
    label: 'Email',
    value: 'hello@tuitionspace.co',
    href: 'mailto:hello@tuitionspace.co',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
    label: 'Book a demo',
    value: '30-minute walkthrough, on your schedule',
    href: 'https://calendly.com/barak-kuchai/30min',
  },
];

export default function ContactPage() {
  return (
    <div style={{ background: '#f7f5f2', minHeight: '100vh' }}>
      <Navbar />

      <main style={{ paddingTop: '60px' }}>
        <div style={{ maxWidth: '1380px', margin: '0 auto', padding: '0 8px' }}>
          <div style={{ background: '#ffffff', border: '1px solid #e8e8e8', borderTop: 'none' }}>

            {/* Page header */}
            <div style={{ padding: 'clamp(28px, 4vw, 56px) clamp(20px, 4vw, 48px) clamp(24px, 3vw, 48px)', borderBottom: '1px solid #e8e8e8' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', border: '1px solid #e8e8e8', borderRadius: '999px', padding: '5px 14px', backgroundColor: '#fbf9f7', marginBottom: '32px' }}>
                <span style={{ fontSize: '12px', fontWeight: 500, color: 'rgba(0,0,0,0.45)' }}>Contact</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '24px', flexWrap: 'wrap' }}>
                <h1 style={{ margin: 0, fontSize: 'clamp(28px, 5vw, 52px)', fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.03em' }}>
                  <span style={{ color: '#0d0d0d' }}>We would love</span>
                  <br />
                  <span style={{ color: 'rgba(13,13,13,0.3)' }}>to hear from you.</span>
                </h1>
                <p style={{ margin: 0, fontSize: 'clamp(14px, 2vw, 16px)', lineHeight: 1.65, color: 'rgba(0,0,0,0.5)', maxWidth: '400px' }}>
                  Whether you have a question about pricing, want a walkthrough, or just want to know if TuitionSpace is the right fit — drop us a message.
                </p>
              </div>
            </div>

            {/* Split: info left, form right */}
            <div style={{ display: 'flex', flexWrap: 'wrap' }}>

              {/* Left — contact info */}
              <div style={{ width: 'clamp(280px, 35%, 420px)', borderRight: '1px solid #e8e8e8', padding: 'clamp(28px, 4vw, 64px) clamp(20px, 3vw, 48px)', display: 'flex', flexDirection: 'column', gap: '40px', boxSizing: 'border-box' }}>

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
                        borderTop: i > 0 ? '1px solid #e8e8e8' : 'none',
                        textDecoration: 'none', color: 'inherit',
                      }}
                    >
                      <div style={{ width: '40px', height: '40px', borderRadius: '10px', border: '1px solid #e8e8e8', backgroundColor: '#fbf9f7', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0d0d0d', flexShrink: 0 }}>
                        {c.icon}
                      </div>
                      <div>
                        <div style={{ fontSize: '13px', fontWeight: 600, color: '#0d0d0d', marginBottom: '3px' }}>{c.label}</div>
                        <div style={{ fontSize: '13px', color: 'rgba(0,0,0,0.5)', lineHeight: 1.5 }}>{c.value}</div>
                      </div>
                    </a>
                  ))}
                </div>

                {/* Demo CTA card */}
                <div style={{ backgroundColor: '#0d0d0d', borderRadius: '12px', padding: '28px 24px' }}>
                  <div style={{ fontSize: '15px', fontWeight: 700, color: '#ffffff', lineHeight: 1.3, letterSpacing: '-0.02em', marginBottom: '10px' }}>
                    See it for yourself.
                  </div>
                  <p style={{ margin: '0 0 20px', fontSize: '13px', lineHeight: 1.6, color: 'rgba(255,255,255,0.5)' }}>
                    Book a free 30-minute demo and we will walk you through the whole platform. No hard sell.
                  </p>
                  <a
                    href="https://calendly.com/barak-kuchai/30min"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ display: 'block', textAlign: 'center', padding: '11px 16px', backgroundColor: '#ff5900', color: '#ffffff', fontSize: '13px', fontWeight: 600, textDecoration: 'none', borderRadius: '8px' }}
                  >
                    Book a demo
                  </a>
                </div>

                {/* Response time */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#22c55e', flexShrink: 0, marginTop: '5px' }} />
                  <p style={{ margin: 0, fontSize: '13px', lineHeight: 1.6, color: 'rgba(0,0,0,0.45)' }}>
                    We are a small team based in the UK. We read every message and reply within a few hours on business days.
                  </p>
                </div>
              </div>

              {/* Right — form */}
              <div style={{ flex: 1, minWidth: '280px' }}>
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
