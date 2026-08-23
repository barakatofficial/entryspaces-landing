import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { posts } from '@/lib/blog';
import { APP_SIGN_UP_URL } from '@/lib/links';

export const metadata: Metadata = {
  title: 'Entryspaces Journal',
  description: 'Clear writing on career evidence, stronger applications and making the next useful move without inventing experience.',
  alternates: { canonical: '/blog' },
  openGraph: {
    type: 'website',
    title: 'Entryspaces Journal',
    description: 'Clear writing on career evidence, stronger applications and making the next useful move without inventing experience.',
    siteName: 'Entryspaces',
    url: '/blog',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Entryspaces career planning and job application workspace' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Entryspaces Journal',
    description: 'Clear writing on career evidence, stronger applications and making the next useful move without inventing experience.',
    images: ['/opengraph-image'],
  },
};

export default function BlogPage() {
  const [featured, ...rest] = posts;

  return (
    <div style={{ background: 'var(--bg-primary)', minHeight: '100vh' }}>
      <style>{`
        .blog-featured-link:hover { background: var(--bg-elevated) !important; }
        .blog-grid-card:hover { background: var(--bg-elevated) !important; }
        .blog-related-card:hover { background: var(--bg-elevated) !important; }
        @media (max-width: 640px) {
          .blog-featured-image { display: none !important; }
        }
      `}</style>
      <Navbar />

      <main style={{ paddingTop: '60px' }}>
        <div style={{ maxWidth: '1380px', margin: '0 auto', padding: '0 8px' }}>

          {/* Page header */}
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderTop: 'none' }}>
            <div style={{ padding: 'clamp(28px, 4vw, 56px) clamp(20px, 4vw, 48px) clamp(24px, 3vw, 48px)', borderBottom: '1px solid var(--border)' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', border: '1px solid var(--border)', borderRadius: '999px', padding: '5px 14px', backgroundColor: 'var(--bg-chip)', marginBottom: '32px' }}>
                <span style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text-body)' }}>Blog</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '24px', flexWrap: 'wrap' }}>
                <h1 style={{ margin: 0, fontSize: 'clamp(28px, 5vw, 52px)', fontWeight: 700, lineHeight: 1.1, letterSpacing: 0 }}>
                  <span style={{ color: 'var(--text-heading)' }}>Notes for building</span>
                  <br />
                  <span style={{ color: 'var(--text-muted)' }}>a stronger career case.</span>
                </h1>
                <p style={{ margin: 0, fontSize: 'clamp(14px, 2vw, 16px)', lineHeight: 1.65, color: 'var(--text-body)', maxWidth: '420px' }}>
                  Practical writing on evidence, applications and career progress.
                </p>
              </div>
            </div>

            {/* Featured post */}
            <Link
              href={`/blog/${featured.slug}`}
              className="blog-featured-link"
              style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', textDecoration: 'none', color: 'inherit', borderBottom: '1px solid var(--border)', transition: 'background 0.15s ease' }}
            >
              {/* Featured image area */}
              <div className="blog-featured-image" style={{ flex: '0 0 45%', minWidth: '280px', background: 'var(--bg-primary)', borderRight: '1px solid var(--border)', minHeight: '240px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px', position: 'relative', overflow: 'hidden' }}>
                <div className="cta-grid" style={{ position: 'absolute', inset: 0, opacity: 0.4 }} />
                <div style={{ position: 'absolute', inset: 0, background: 'rgba(94,106,210,0.08)' }} />
                <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
                  <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)' }}>Featured</span>
                </div>
              </div>

              {/* Featured content */}
              <div style={{ flex: 1, minWidth: '280px', padding: 'clamp(28px, 4vw, 48px)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px', flexWrap: 'wrap' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', border: '1px solid var(--border)', borderRadius: '999px', padding: '4px 12px', backgroundColor: 'var(--bg-chip)', fontSize: '11px', fontWeight: 500, color: 'var(--text-body)' }}>
                    {featured.category}
                  </span>
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{featured.date}</span>
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{featured.readTime}</span>
                </div>
                <h2 style={{ margin: '0 0 16px', fontSize: 'clamp(18px, 3vw, 28px)', fontWeight: 700, lineHeight: 1.2, letterSpacing: 0, color: 'var(--text-heading)', maxWidth: '520px' }}>
                  {featured.title}
                </h2>
                <p style={{ margin: '0 0 28px', fontSize: 'clamp(13px, 1.5vw, 15px)', lineHeight: 1.65, color: 'var(--text-body)', maxWidth: '480px' }}>
                  {featured.description}
                </p>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: 500, color: 'var(--text-heading)', borderBottom: '1px solid var(--text-heading)', paddingBottom: '2px' }}>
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
                    borderLeft: '1px solid var(--border)',
                    borderTop: '1px solid var(--border)',
                    padding: 'clamp(20px, 3vw, 32px)',
                    transition: 'background 0.15s ease',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px', flexWrap: 'wrap' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', border: '1px solid var(--border)', borderRadius: '999px', padding: '3px 10px', backgroundColor: 'var(--bg-chip)', fontSize: '11px', fontWeight: 500, color: 'var(--text-body)' }}>
                      {post.category}
                    </span>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{post.readTime}</span>
                  </div>
                  <h2 style={{ margin: '0 0 12px', fontSize: 'clamp(16px, 2vw, 18px)', fontWeight: 600, lineHeight: 1.3, letterSpacing: 0, color: 'var(--text-heading)', flex: 1 }}>
                    {post.title}
                  </h2>
                  <p style={{ margin: '0 0 20px', fontSize: '13px', lineHeight: 1.65, color: 'var(--text-body)' }}>
                    {post.description}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{post.date}</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderTop: 'none', padding: 'clamp(28px, 4vw, 48px)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px' }}>
            <div>
              <p style={{ margin: '0 0 4px', fontSize: '16px', fontWeight: 600, color: 'var(--text-heading)' }}>Ready to shape your own version?</p>
              <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-body)' }}>Start with your real experience and build from there.</p>
            </div>
            <a href={APP_SIGN_UP_URL} className="shine-btn" style={{ display: 'inline-flex', alignItems: 'center', padding: '12px 24px', backgroundColor: '#5e6ad2', color: '#ffffff', fontSize: '13px', fontWeight: 600, textDecoration: 'none', borderRadius: '8px', whiteSpace: 'nowrap' }}>
              Build my profile
            </a>
          </div>

          <div style={{ paddingTop: '32px' }} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
