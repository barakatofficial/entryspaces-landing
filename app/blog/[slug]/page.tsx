import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getPost, getRelatedPosts, posts, type Block } from '@/lib/blog';
import { APP_SIGN_UP_URL } from '@/lib/links';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://entryspaces.com';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.seo.title,
    description: post.seo.description,
    keywords: post.seo.keywords,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: 'article',
      title: post.seo.title,
      description: post.seo.description,
      url: `${siteUrl}/blog/${post.slug}`,
      publishedTime: post.dateISO,
      authors: [post.author.name],
      tags: post.seo.keywords,
      images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.seo.title,
      description: post.seo.description,
      images: ['/opengraph-image'],
    },
  };
}

function renderBlock(block: Block, i: number) {
  switch (block.type) {
    case 'h2':
      return (
        <h2 key={i} style={{ margin: '48px 0 16px', fontSize: 'clamp(18px, 3vw, 22px)', fontWeight: 700, lineHeight: 1.2, letterSpacing: '-0.025em', color: 'var(--text-heading)' }}>
          {block.text}
        </h2>
      );
    case 'h3':
      return (
        <h3 key={i} style={{ margin: '28px 0 12px', fontSize: '16px', fontWeight: 600, lineHeight: 1.3, color: 'var(--text-heading)' }}>
          {block.text}
        </h3>
      );
    case 'p':
      return (
        <p key={i} style={{ margin: '0 0 20px', fontSize: '16px', lineHeight: 1.75, color: 'var(--text-body)', fontWeight: 400 }}>
          {block.text}
        </p>
      );
    case 'ul':
      return (
        <ul key={i} style={{ margin: '0 0 24px', paddingLeft: '0', listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {block.items.map((item, j) => (
            <li key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '16px', lineHeight: 1.65, color: 'var(--text-body)' }}>
              <div style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: '#5e6ad2', flexShrink: 0, marginTop: '10px' }} />
              {item}
            </li>
          ))}
        </ul>
      );
    case 'callout':
      return (
        <div key={i} style={{ margin: '32px 0', padding: '24px 28px', backgroundColor: 'var(--bg-elevated)', borderLeft: '3px solid #5e6ad2', borderRadius: '0 8px 8px 0' }}>
          <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.7, color: 'var(--text-heading)', fontWeight: 500 }}>
            {block.text}
          </p>
        </div>
      );
    default:
      return null;
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = getRelatedPosts(slug, 3);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.dateISO,
    dateModified: post.dateISO,
    author: { '@type': 'Person', name: post.author.name },
    publisher: { '@type': 'Organization', name: 'Entryspaces', url: siteUrl },
    url: `${siteUrl}/blog/${post.slug}`,
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${siteUrl}/blog/${post.slug}` },
    keywords: post.seo.keywords.join(', '),
  };

  return (
    <div style={{ background: 'var(--bg-primary)', minHeight: '100vh' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <style>{`
        .blog-back-link:hover { color: var(--text-heading) !important; }
        .blog-related-card:hover { background: var(--bg-elevated) !important; }
        @media (max-width: 768px) {
          .blog-sidebar { display: none !important; }
          .blog-mobile-cta { display: block !important; }
        }
      `}</style>
      <Navbar />

      <main style={{ paddingTop: '60px' }}>
        <div style={{ maxWidth: '1380px', margin: '0 auto', padding: '0 8px' }}>
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderTop: 'none' }}>

            {/* Article header */}
            <div style={{ padding: 'clamp(28px, 4vw, 56px) clamp(20px, 4vw, 48px) clamp(24px, 3vw, 48px)', borderBottom: '1px solid var(--border)', maxWidth: '800px' }}>
              {/* Back + breadcrumb */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '32px' }}>
                <Link
                  href="/blog"
                  className="blog-back-link"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--text-body)', textDecoration: 'none', transition: 'color 0.15s' }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 12H5M12 19l-7-7 7-7" />
                  </svg>
                  Blog
                </Link>
                <span style={{ fontSize: '13px', color: 'rgba(0,0,0,0.25)' }}>/</span>
                <span style={{ fontSize: '13px', color: 'var(--text-body)' }}>{post.category}</span>
              </div>

              {/* Meta */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px', flexWrap: 'wrap' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', border: '1px solid var(--border)', borderRadius: '999px', padding: '4px 12px', backgroundColor: 'var(--bg-chip)', fontSize: '11px', fontWeight: 500, color: 'var(--text-body)' }}>
                  {post.category}
                </span>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{post.date}</span>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{post.readTime}</span>
              </div>

              {/* Title */}
              <h1 style={{ margin: '0 0 28px', fontSize: 'clamp(24px, 4vw, 40px)', fontWeight: 700, lineHeight: 1.12, letterSpacing: '-0.03em', color: 'var(--text-heading)' }}>
                {post.title}
              </h1>

              {/* Author */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: post.author.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 600, color: '#15191E', flexShrink: 0 }}>
                  {post.author.initials}
                </div>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-heading)' }}>{post.author.name}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-body)', marginTop: '1px' }}>{post.author.role}</div>
                </div>
              </div>
            </div>

            {/* Mobile CTA (shown above article body on small screens) */}
            <div className="blog-mobile-cta" style={{ display: 'none', borderBottom: '1px solid var(--border)' }}>
              <div style={{ padding: '24px 20px', backgroundColor: 'var(--text-heading)' }}>
                <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--bg-card)', lineHeight: 1.3, letterSpacing: '-0.02em', marginBottom: '8px' }}>
                  Your Profile should power more than one CV.
                </div>
                <p style={{ margin: '0 0 16px', fontSize: '13px', lineHeight: 1.6, color: 'rgba(255,255,255,0.55)' }}>
                  Connect your evidence, Plan and applications in one workspace.
                </p>
                <a href={APP_SIGN_UP_URL} className="shine-btn" style={{ display: 'block', textAlign: 'center', padding: '11px 16px', backgroundColor: '#5e6ad2', color: '#ffffff', fontSize: '13px', fontWeight: 600, textDecoration: 'none', borderRadius: '8px' }}>
                  Build my profile
                </a>
              </div>
            </div>

            {/* Article body + sidebar */}
            <div style={{ display: 'flex', alignItems: 'flex-start', flexWrap: 'wrap' }}>

              {/* Body */}
              <article style={{ flex: 1, padding: 'clamp(28px, 4vw, 56px) clamp(20px, 4vw, 48px)', maxWidth: '720px', minWidth: 0, boxSizing: 'border-box' }}>
                <p style={{ margin: '0 0 20px', fontSize: 'clamp(15px, 2vw, 18px)', lineHeight: 1.7, color: 'var(--text-body)', fontWeight: 400, letterSpacing: 0 }}>
                  {post.description}
                </p>
                <div style={{ height: '1px', background: 'var(--border)', margin: '28px 0' }} />
                {post.content.map((block, i) => renderBlock(block, i))}
              </article>

              {/* Sidebar — hidden on mobile via CSS */}
              <aside className="blog-sidebar" style={{ width: '280px', flexShrink: 0, borderLeft: '1px solid var(--border)', padding: '56px 32px', position: 'sticky', top: '80px', alignSelf: 'flex-start' }}>
                {/* CTA card */}
                <div style={{ backgroundColor: 'var(--text-heading)', borderRadius: '12px', padding: '28px 24px', marginBottom: '32px' }}>
                  <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--bg-card)', lineHeight: 1.3, letterSpacing: '-0.02em', marginBottom: '10px' }}>
                    Build once. Reuse everywhere.
                  </div>
                  <p style={{ margin: '0 0 20px', fontSize: '12px', lineHeight: 1.6, color: 'rgba(255,255,255,0.55)' }}>
                    Use one confirmed Profile across roles, applications and interview preparation.
                  </p>
                  <a href={APP_SIGN_UP_URL} className="shine-btn" style={{ display: 'block', textAlign: 'center', padding: '10px 16px', backgroundColor: '#5e6ad2', color: '#ffffff', fontSize: '12px', fontWeight: 600, textDecoration: 'none', borderRadius: '8px' }}>
                    Build my profile
                  </a>
                </div>

                {/* Related posts */}
                <div>
                  <p style={{ margin: '0 0 16px', fontSize: '11px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>More articles</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                    {related.map((r, i) => (
                      <Link
                        key={r.slug}
                        href={`/blog/${r.slug}`}
                        style={{ display: 'block', padding: '14px 0', borderTop: i > 0 ? '1px solid var(--border)' : 'none', textDecoration: 'none', color: 'inherit' }}
                      >
                        <span style={{ display: 'inline-flex', alignItems: 'center', border: '1px solid var(--border)', borderRadius: '999px', padding: '2px 8px', backgroundColor: 'var(--bg-chip)', fontSize: '10px', fontWeight: 500, color: 'var(--text-muted)', marginBottom: '6px' }}>
                          {r.category}
                        </span>
                        <p style={{ margin: 0, fontSize: '13px', fontWeight: 500, lineHeight: 1.4, color: 'var(--text-heading)' }}>{r.title}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              </aside>
            </div>

            {/* Bottom CTA */}
            <div style={{ borderTop: '1px solid var(--border)', padding: 'clamp(36px, 5vw, 56px) clamp(20px, 4vw, 48px)', textAlign: 'center', background: 'var(--bg-elevated)' }}>
              <div style={{ maxWidth: '520px', margin: '0 auto' }}>
                <div style={{ height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', fontSize: '20px', fontWeight: 700, letterSpacing: '-0.03em', color: 'var(--text-heading)' }}>ENTRYSPACES</div>
                <h2 style={{ margin: '0 0 16px', fontSize: 'clamp(20px, 3vw, 32px)', fontWeight: 700, lineHeight: 1.15, letterSpacing: '-0.03em', color: 'var(--text-heading)' }}>
                  Build from what is true.
                </h2>
                <p style={{ margin: '0 0 28px', fontSize: '15px', lineHeight: 1.65, color: 'var(--text-body)' }}>
                  Build a truthful Profile, see where you stand and turn it into a practical next step.
                </p>
                <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <a href={APP_SIGN_UP_URL} className="shine-btn" style={{ display: 'inline-flex', alignItems: 'center', padding: '13px 28px', backgroundColor: '#5e6ad2', color: '#ffffff', fontSize: '14px', fontWeight: 600, textDecoration: 'none', borderRadius: '8px' }}>
                    Build my profile
                  </a>
                  <a href="/contact" style={{ display: 'inline-flex', alignItems: 'center', padding: '13px 28px', backgroundColor: 'var(--bg-card)', color: 'var(--text-heading)', fontSize: '14px', fontWeight: 500, textDecoration: 'none', borderRadius: '8px', border: '1px solid var(--border)' }}>
                    Contact us
                  </a>
                </div>
              </div>
            </div>

            {/* Related articles grid */}
            <div style={{ borderTop: '1px solid var(--border)' }}>
              <div style={{ padding: 'clamp(24px, 3vw, 40px) clamp(20px, 4vw, 48px) 20px', borderBottom: '1px solid var(--border)' }}>
                <p style={{ margin: 0, fontSize: '11px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Continue reading</p>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                {related.map((r, i) => (
                  <Link
                    key={r.slug}
                    href={`/blog/${r.slug}`}
                    className="blog-related-card"
                    style={{
                      flex: '1 1 260px',
                      display: 'flex', flexDirection: 'column',
                      padding: 'clamp(20px, 3vw, 32px) clamp(20px, 3vw, 40px)',
                      borderRight: i < related.length - 1 ? '1px solid var(--border)' : 'none',
                      borderTop: '1px solid var(--border)',
                      textDecoration: 'none', color: 'inherit',
                      transition: 'background 0.15s',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', border: '1px solid var(--border)', borderRadius: '999px', padding: '3px 10px', backgroundColor: 'var(--bg-chip)', fontSize: '10px', fontWeight: 500, color: 'var(--text-body)' }}>
                        {r.category}
                      </span>
                      <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{r.readTime}</span>
                    </div>
                    <h3 style={{ margin: '0 0 10px', fontSize: 'clamp(14px, 2vw, 16px)', fontWeight: 600, lineHeight: 1.35, letterSpacing: '-0.015em', color: 'var(--text-heading)', flex: 1 }}>
                      {r.title}
                    </h3>
                    <p style={{ margin: '0 0 20px', fontSize: '13px', lineHeight: 1.6, color: 'var(--text-body)' }}>
                      {r.description}
                    </p>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '12px', fontWeight: 500, color: 'var(--text-heading)' }}>
                      Read
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </div>
                  </Link>
                ))}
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
