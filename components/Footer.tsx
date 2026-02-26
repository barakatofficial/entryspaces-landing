'use client';

interface FooterProps {
  brandName: string;
  tagline: string;
  ctaText: string;
  ctaLink: string;
  sections: {
    title: string;
    links: { text: string; href: string; external?: boolean }[];
  }[];
  copyright: string;
  credits?: {
    text: string;
    link: string;
  };
}

const Footer = ({ brandName, tagline, ctaText, ctaLink, sections, copyright, credits }: FooterProps) => {
  return (
    <footer className="w-full px-5 py-12" style={{ backgroundColor: 'var(--color-purple-800)', borderTop: '1px solid var(--color-purple-600)' }}>
      <div className="w-full max-w-7xl mx-auto">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Left Container - Brand */}
          <div className="lg:col-span-2">
            {/* Brand Name */}
            <h4 className="text-xl font-semibold mb-4" style={{ color: 'var(--color-white-100)' }}>
              {brandName}
            </h4>

            {/* Tagline */}
            <p className="leading-relaxed mb-6 max-w-md" style={{ color: 'var(--color-purple-300)' }}>
              {tagline}
            </p>

            {/* CTA Button */}
            <a
              href="https://app.refyne.so"
              className="flip-btn inline-flex items-center justify-center px-6 py-3 font-medium rounded-lg transition-shadow duration-300 hover:shadow-lg active:scale-95"
              style={{ backgroundColor: 'var(--color-white-100)', color: 'var(--color-purple-600)' }}
            >
              <span className="flip-btn-inner">
                <span className="flip-btn-text">{ctaText}</span>
                <span className="flip-btn-text">{ctaText}</span>
              </span>
            </a>
          </div>

          {/* Links Sections */}
          {sections.map((section, index) => (
            <div key={index}>
              <h5 className="text-sm font-semibold mb-4" style={{ color: 'var(--color-white-100)' }}>
                {section.title}
              </h5>
              <div className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <div key={linkIndex}>
                    <a
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noopener noreferrer' : undefined}
                      className="transition-colors duration-200 block text-sm hover:text-white"
                      style={{ color: 'var(--color-purple-300)' }}
                    >
                      {link.text}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4" style={{ borderTop: '1px solid var(--color-purple-700)' }}>
          <p className="text-sm" style={{ color: 'var(--color-purple-300)' }}>
            {copyright}
          </p>
          {credits && (
            <a
              href={credits.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm transition-colors duration-200 hover:text-white"
              style={{ color: 'var(--color-purple-300)' }}
            >
              {credits.text}
            </a>
          )}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
