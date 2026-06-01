import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { posts } from '@/lib/blog';

export const metadata: Metadata = {
  title: 'Tuition Centre Management Blog',
  description: 'Practical guides on running a tuition centre in the UK — attendance, pricing, parent retention, and scaling. Written by people who have done it, not copywriters.',
  alternates: { canonical: '/blog' },
  openGraph: {
    type: 'website',
    title: 'Tuition Centre Management Blog | TuitionSpace',
    description: 'Practical guides on running a tuition centre in the UK — attendance, pricing, parent retention, and scaling. Written by people who have done it, not copywriters.',
    url: 'https://tuitionspace.co/blog',
    siteName: 'TuitionSpace',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tuition Centre Management Blog | TuitionSpace',
    description: 'Practical guides on running a tuition centre in the UK — attendance, pricing, parent retention, and scaling.',
  },
};

export default function BlogPage() {
  const [featured, ...rest] = posts;

  return (
    <div style={{ background: '#f7f5f2', minHeight: '100vh' }}>
      <style>{`
        .blog-featured-link:hover { background: #fafafa !important; }
        .blog-grid-card:hover { background: #fafafa !important; }
        .blog-related-card:hover { background: #fafafa !important; }
        @media (max-width: 640px) {
          .blog-featured-image { display: none !important; }
        }
      `}</style>
      <Navbar />

      <main style={{ paddingTop: '60px' }}>
        <div style={{ maxWidth: '1380px', margin: '0 auto', padding: '0 8px' }}>

          {/* Page header */}
          <div style={{ background: '#ffffff', border: '1px solid #e8e8e8', borderTop: 'none' }}>
            <div style={{ padding: 'clamp(28px, 4vw, 56px) clamp(20px, 4vw, 48px) clamp(24px, 3vw, 48px)', borderBottom: '1px solid #e8e8e8' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', border: '1px solid #e8e8e8', borderRadius: '999px', padding: '5px 14px', backgroundColor: '#fbf9f7', marginBottom: '32px' }}>
                <span style={{ fontSize: '12px', fontWeight: 500, color: 'rgba(0,0,0,0.45)' }}>Blog</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '24px', flexWrap: 'wrap' }}>
                <h1 style={{ margin: 0, fontSize: 'clamp(28px, 5vw, 52px)', fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.03em' }}>
                  <span style={{ color: '#0d0d0d' }}>Guides for tuition</span>
                  <br />
                  <span style={{ color: 'rgba(13,13,13,0.3)' }}>centre owners.</span>
                </h1>
                <p style={{ margin: 0, fontSize: 'clamp(14px, 2vw, 16px)', lineHeight: 1.65, color: 'rgba(0,0,0,0.5)', maxWidth: '420px' }}>
                  Practical, honest writing on running a tuition centre — from admin to growth to retention. No fluff.
                </p>
              </div>
            </div>

            {/* Featured post */}
            <Link
              href={`/blog/${featured.slug}`}
              className="blog-featured-link"
              style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', textDecoration: 'none', color: 'inherit', borderBottom: '1px solid #e8e8e8', transition: 'background 0.15s ease' }}
            >
              {/* Featured image area */}
              <div className="blog-featured-image" style={{ flex: '0 0 45%', minWidth: '280px', background: '#f7f5f2', borderRight: '1px solid #e8e8e8', minHeight: '240px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(/bg-v1.jpeg)', backgroundSize: 'cover', backgroundPosition: 'center', filter: 'blur(14px)', transform: 'scale(1.1)', opacity: 0.7 }} />
                <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.25)' }} />
                <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
                  <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)' }}>Featured</span>
                </div>
              </div>

              {/* Featured content */}
              <div style={{ flex: 1, minWidth: '280px', padding: 'clamp(28px, 4vw, 48px)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px', flexWrap: 'wrap' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', border: '1px solid #e8e8e8', borderRadius: '999px', padding: '4px 12px', backgroundColor: '#fbf9f7', fontSize: '11px', fontWeight: 500, color: 'rgba(0,0,0,0.5)' }}>
                    {featured.category}
                  </span>
                  <span style={{ fontSize: '12px', color: 'rgba(0,0,0,0.4)' }}>{featured.date}</span>
                  <span style={{ fontSize: '12px', color: 'rgba(0,0,0,0.4)' }}>{featured.readTime}</span>
                </div>
                <h2 style={{ margin: '0 0 16px', fontSize: 'clamp(18px, 3vw, 28px)', fontWeight: 700, lineHeight: 1.2, letterSpacing: '-0.025em', color: '#0d0d0d', maxWidth: '520px' }}>
                  {featured.title}
                </h2>
                <p style={{ margin: '0 0 28px', fontSize: 'clamp(13px, 1.5vw, 15px)', lineHeight: 1.65, color: 'rgba(0,0,0,0.5)', maxWidth: '480px' }}>
                  {featured.description}
                </p>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: 500, color: '#0d0d0d', borderBottom: '1px solid #0d0d0d', paddingBottom: '2px' }}>
                  Read article
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>

            {/* Article grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))' }}>
              {rest.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="blog-grid-card"
                  style={{
                    display: 'flex', flexDirection: 'column', textDecoration: 'none', color: 'inherit',
                    borderLeft: '1px solid #e8e8e8',
                    borderTop: '1px solid #e8e8e8',
                    padding: 'clamp(20px, 3vw, 32px)',
                    transition: 'background 0.15s ease',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px', flexWrap: 'wrap' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', border: '1px solid #e8e8e8', borderRadius: '999px', padding: '3px 10px', backgroundColor: '#fbf9f7', fontSize: '11px', fontWeight: 500, color: 'rgba(0,0,0,0.45)' }}>
                      {post.category}
                    </span>
                    <span style={{ fontSize: '11px', color: 'rgba(0,0,0,0.35)' }}>{post.readTime}</span>
                  </div>
                  <h2 style={{ margin: '0 0 12px', fontSize: 'clamp(16px, 2vw, 18px)', fontWeight: 600, lineHeight: 1.3, letterSpacing: '-0.02em', color: '#0d0d0d', flex: 1 }}>
                    {post.title}
                  </h2>
                  <p style={{ margin: '0 0 20px', fontSize: '13px', lineHeight: 1.65, color: 'rgba(0,0,0,0.5)' }}>
                    {post.description}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '12px', color: 'rgba(0,0,0,0.35)' }}>{post.date}</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(0,0,0,0.4)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div style={{ background: '#ffffff', border: '1px solid #e8e8e8', borderTop: 'none', padding: 'clamp(28px, 4vw, 48px)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px' }}>
            <div>
              <p style={{ margin: '0 0 4px', fontSize: '16px', fontWeight: 600, color: '#0d0d0d' }}>Ready to see it in action?</p>
              <p style={{ margin: 0, fontSize: '14px', color: 'rgba(0,0,0,0.5)' }}>Try TuitionSpace free for 14 days. No credit card required.</p>
            </div>
            <a href="https://app.tuitionspace.co/signup" style={{ display: 'inline-flex', alignItems: 'center', padding: '12px 24px', backgroundColor: '#ff5900', color: '#ffffff', fontSize: '13px', fontWeight: 500, textDecoration: 'none', borderRadius: '8px', whiteSpace: 'nowrap' }}>
              Start free trial
            </a>
          </div>

          <div style={{ paddingTop: '32px' }} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
