'use client';

const Footer = () => {
  const sections = [
    {
      title: 'Product',
      links: [
        { text: 'Features', href: '#features' },
        { text: 'Pricing', href: '#pricing' },
        { text: 'FAQ', href: '#faq' },
      ],
    },
    {
      title: 'Connect',
      links: [
        { text: 'Instagram', href: 'https://www.instagram.com/', external: true },
        { text: 'Twitter / X', href: 'https://x.com/', external: true },
        { text: 'LinkedIn', href: 'https://www.linkedin.com/', external: true },
      ],
    },
    {
      title: 'Legal',
      links: [
        { text: 'Privacy Policy', href: '/privacy' },
        { text: 'Terms of Service', href: '/terms' },
        { text: 'Contact', href: '/contact' },
      ],
    },
  ];

  return (
    <footer style={{ backgroundColor: '#15191E', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="max-w-[1200px] mx-auto px-5 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">

          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="/" className="inline-block mb-4">
              <span className="text-[18px] font-bold tracking-tight" style={{ color: '#ffffff' }}>
                Tuition<span style={{ color: '#FF5900' }}>Space</span>
              </span>
            </a>
            <p className="text-[13px] leading-[1.7] max-w-[280px] mb-6" style={{ color: 'rgba(255,255,255,0.35)' }}>
              A full operations platform for tuition centres and independent tutors. Attendance, payments, parent communication, and analytics — all in one place.
            </p>
            <a
              href="https://app.tuitionspace.co/signup"
              className="inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-semibold rounded-lg transition-opacity duration-150 hover:opacity-90"
              style={{ backgroundColor: '#FF5900', color: '#ffffff' }}
            >
              Start free trial
            </a>
          </div>

          {/* Links */}
          {sections.map((section) => (
            <div key={section.title}>
              <h5 className="text-[11px] font-semibold uppercase tracking-widest mb-4" style={{ color: 'rgba(255,255,255,0.4)' }}>
                {section.title}
              </h5>
              <div className="space-y-2.5">
                {section.links.map((link) => (
                  <a
                    key={link.text}
                    href={link.href}
                    target={'external' in link && link.external ? '_blank' : undefined}
                    rel={'external' in link && link.external ? 'noopener noreferrer' : undefined}
                    className="block text-[13px] transition-opacity duration-150 hover:opacity-100"
                    style={{ color: 'rgba(255,255,255,0.45)' }}
                  >
                    {link.text}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div
          className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}
        >
          <p className="text-[12px]" style={{ color: 'rgba(255,255,255,0.25)' }}>
            © 2025 TuitionSpace. All rights reserved.
          </p>
          <p className="text-[12px]" style={{ color: 'rgba(255,255,255,0.2)' }}>
            Built for people who run tuition centres.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
