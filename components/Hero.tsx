'use client';

const Hero = () => {
  return (
    <section className="relative overflow-hidden" style={{ backgroundColor: 'var(--bg-primary)' }}>
      {/* Content */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-5 pt-36 md:pt-48 pb-10 md:pb-14">

        {/* Eyebrow */}
        <div className="text-center mb-3 animate-fadeInUp" style={{ animationDelay: '0ms' }}>
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[12px] font-medium" style={{
            backgroundColor: 'var(--color-purple-100)',
            color: 'var(--color-purple-600)',
          }}>
            Trusted by education providers across the UK
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-center text-[2.25rem] sm:text-[3rem] md:text-[3.5rem] lg:text-[4rem] font-bold leading-[1.08] tracking-[-0.03em] max-w-[700px] mx-auto animate-fadeInUp" style={{
          color: 'var(--color-purple-800)',
          animationDelay: '100ms'
        }}>
          Education management, refined.
        </h1>

        {/* Subheadline */}
        <p className="mt-4 max-w-[480px] text-center text-[15px] md:text-[17px] leading-[1.6] mx-auto animate-fadeInUp" style={{
          color: 'var(--internal-color-accent-foreground)',
          animationDelay: '200ms'
        }}>
          The all-in-one platform to manage students, track attendance, engage parents, and streamline your operations.
        </p>

        {/* CTAs */}
        <div className="flex items-center justify-center gap-2.5 mt-7 animate-fadeInUp" style={{ animationDelay: '300ms' }}>
          <a
            href="https://app.refyne.so/signup"
            className="inline-flex items-center justify-center px-6 py-2 text-[14px] font-semibold rounded-xl transition-all duration-300 hover:scale-[1.03] hover:shadow-lg active:scale-[0.97]"
            style={{ backgroundColor: 'var(--color-purple-600)', color: 'white' }}
          >
            Get Started
          </a>
          <a
            href="mailto:hello@refyne.so"
            className="inline-flex items-center justify-center px-6 py-2 text-[14px] font-semibold rounded-xl transition-all duration-300 hover:scale-[1.03] hover:shadow-md active:scale-[0.97]"
            style={{ backgroundColor: 'var(--color-purple-100)', color: 'var(--color-purple-700)' }}
          >
            Contact Sales
          </a>
        </div>
      </div>

      {/* Screenshot - Full Width */}
      <div className="relative z-10 w-full px-5 animate-fadeInUp" style={{ animationDelay: '400ms' }}>
        <div className="relative rounded-2xl overflow-hidden p-2 md:p-3" style={{
          backgroundColor: 'var(--color-purple-100)',
          border: '1px solid var(--color-purple-200)',
          boxShadow: '0 20px 60px rgba(82, 47, 128, 0.15), 0 8px 24px rgba(82, 47, 128, 0.08)',
        }}>
          <img
            src="/dashboard.png"
            alt="Refyne Dashboard"
            className="w-full h-auto block rounded-xl"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
