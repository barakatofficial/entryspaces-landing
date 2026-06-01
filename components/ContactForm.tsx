'use client';

import { useState } from 'react';

type Field = { name: string; email: string; topic: string; message: string };
const empty: Field = { name: '', email: '', topic: '', message: '' };

const topics = [
  'General enquiry',
  'Book a demo',
  'Pricing question',
  'Technical support',
  'Partnership',
];

const inputBase: React.CSSProperties = {
  width: '100%',
  padding: '11px 14px',
  fontSize: '14px',
  color: '#0d0d0d',
  backgroundColor: '#ffffff',
  border: '1px solid #e8e8e8',
  borderRadius: '8px',
  outline: 'none',
  transition: 'border-color 0.15s',
  boxSizing: 'border-box',
  fontFamily: 'inherit',
};

const label: React.CSSProperties = {
  display: 'block',
  fontSize: '11px',
  fontWeight: 600,
  letterSpacing: '0.07em',
  textTransform: 'uppercase',
  color: 'rgba(0,0,0,0.45)',
  marginBottom: '8px',
};

export default function ContactForm() {
  const [fields, setFields] = useState<Field>(empty);
  const [focused, setFocused] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const set = (k: keyof Field) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setFields((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      });
      if (!res.ok) throw new Error('Failed');
      setSubmitted(true);
      setFields(empty);
    } catch {
      alert('Something went wrong. Please email us directly at hello@tuitionspace.co');
    } finally {
      setSubmitting(false);
    }
  };

  const borderFor = (name: string) => ({ ...inputBase, borderColor: focused === name ? '#0d0d0d' : '#e8e8e8' });

  if (submitted) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center', height: '100%', padding: 'clamp(36px, 5vw, 64px)' }}>
        <div style={{ width: '44px', height: '44px', borderRadius: '50%', backgroundColor: '#ff5900', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>
        <h2 style={{ margin: '0 0 12px', fontSize: '24px', fontWeight: 700, letterSpacing: '-0.025em', color: '#0d0d0d' }}>Message sent.</h2>
        <p style={{ margin: '0 0 28px', fontSize: '15px', lineHeight: 1.65, color: 'rgba(0,0,0,0.5)' }}>
          Thanks for reaching out. We usually reply within a few hours during business days.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          style={{ fontSize: '13px', fontWeight: 500, color: '#0d0d0d', background: 'none', border: 'none', padding: 0, cursor: 'pointer', textDecoration: 'underline', textUnderlineOffset: '3px' }}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ padding: 'clamp(28px, 4vw, 64px)', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        <div style={{ flex: '1 1 200px' }}>
          <label style={label}>Full name</label>
          <input
            required
            type="text"
            placeholder="Jane Smith"
            value={fields.name}
            onChange={set('name')}
            onFocus={() => setFocused('name')}
            onBlur={() => setFocused(null)}
            style={borderFor('name')}
          />
        </div>
        <div style={{ flex: '1 1 200px' }}>
          <label style={label}>Email address</label>
          <input
            required
            type="email"
            placeholder="jane@yourcentre.co.uk"
            value={fields.email}
            onChange={set('email')}
            onFocus={() => setFocused('email')}
            onBlur={() => setFocused(null)}
            style={borderFor('email')}
          />
        </div>
      </div>

      <div>
        <label style={label}>Topic</label>
        <select
          value={fields.topic}
          onChange={set('topic')}
          onFocus={() => setFocused('topic')}
          onBlur={() => setFocused(null)}
          style={{ ...borderFor('topic'), appearance: 'none', backgroundImage: `url("data:image/svg+xml,%3Csvg width='10' height='6' viewBox='0 0 10 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%23999' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 14px center', paddingRight: '36px', cursor: 'pointer', color: fields.topic ? '#0d0d0d' : 'rgba(0,0,0,0.4)' }}
        >
          <option value="" disabled>Select a topic</option>
          {topics.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      <div>
        <label style={label}>Message</label>
        <textarea
          required
          rows={6}
          placeholder="Tell us what you need — we read every message."
          value={fields.message}
          onChange={set('message')}
          onFocus={() => setFocused('message')}
          onBlur={() => setFocused(null)}
          style={{ ...borderFor('message'), resize: 'vertical', lineHeight: 1.6 }}
        />
      </div>

      <div>
        <button
          type="submit"
          disabled={submitting}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            padding: '13px 28px', backgroundColor: submitting ? 'rgba(255,89,0,0.6)' : '#ff5900',
            color: '#ffffff', fontSize: '14px', fontWeight: 600,
            border: 'none', borderRadius: '8px', cursor: submitting ? 'not-allowed' : 'pointer',
            transition: 'opacity 0.15s', fontFamily: 'inherit',
          }}
        >
          {submitting ? 'Sending…' : 'Send message'}
          {!submitting && (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          )}
        </button>
        <p style={{ margin: '12px 0 0', fontSize: '12px', color: 'rgba(0,0,0,0.4)' }}>
          We usually reply within a few hours on business days.
        </p>
      </div>
    </form>
  );
}
