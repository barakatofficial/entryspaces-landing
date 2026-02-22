'use client';

const logos = [
  { type: 'image' as const, src: '/gic-log.png', alt: 'Greenwich Islamic Centre' },
  { type: 'image' as const, src: '/shm-logo.png', alt: 'Streatham Hill Mosque' },
  { type: 'text' as const, name: 'Bright Futures Academy' },
  { type: 'text' as const, name: 'Excel Tuition' },
  { type: 'text' as const, name: 'Pinnacle Learning' },
  { type: 'text' as const, name: 'Horizon Education' },
];

const LogoBar = () => {
  return (
    <section className="relative py-52 md:py-80" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="max-w-[1250px] mx-auto px-5">
        {/* Heading */}
        <h2
          className="text-center text-[18px] md:text-[22px] font-bold mb-10 md:mb-12"
          style={{ color: 'var(--color-purple-800)' }}
        >
          Trusted by education providers across the UK
        </h2>

        {/* Logo Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 items-center justify-items-center gap-8 md:gap-10">
          {logos.map((logo, index) => (
            <div
              key={index}
              className="flex items-center justify-center h-10 opacity-40 hover:opacity-60 transition-opacity duration-300 grayscale"
            >
              {logo.type === 'image' ? (
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="h-8 md:h-10 w-auto object-contain"
                />
              ) : (
                <span
                  className="text-[14px] md:text-[15px] font-semibold whitespace-nowrap"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {logo.name}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LogoBar;
