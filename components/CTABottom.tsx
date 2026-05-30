'use client';

const CTABottom = () => {
  return (
    <section className="relative overflow-hidden py-20 md:py-28" style={{ backgroundColor: '#15191E' }}>
      {/* Subtle radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 60% at 50% 100%, rgba(255,89,0,0.1) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-[720px] mx-auto px-5 text-center">
        <h2
          className="text-[2rem] sm:text-[2.75rem] md:text-[3.5rem] font-bold leading-[1.1] tracking-[-0.03em] mb-5"
          style={{ color: '#ffffff' }}
        >
          Start managing your tuition centre the right way.
        </h2>
        <p
          className="text-[15px] md:text-[16px] leading-[1.65] max-w-[500px] mx-auto mb-8"
          style={{ color: 'rgba(255,255,255,0.5)' }}
        >
          Join tuition centres and independent tutors already using TuitionSpace. Free trial, no credit card required.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href="https://app.tuitionspace.co/signup"
            className="inline-flex items-center justify-center px-8 py-3.5 text-[14px] font-semibold rounded-xl transition-opacity duration-150 hover:opacity-90 active:scale-[0.98]"
            style={{ backgroundColor: '#FF5900', color: '#ffffff' }}
          >
            Start free trial
          </a>
          <a
            href="https://calendly.com/barak-kuchai/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-3.5 text-[14px] font-semibold rounded-xl transition-opacity duration-150 hover:opacity-80 active:scale-[0.98]"
            style={{
              backgroundColor: 'rgba(255,255,255,0.07)',
              color: 'rgba(255,255,255,0.7)',
              border: '1px solid rgba(255,255,255,0.12)',
            }}
          >
            Book a demo
          </a>
        </div>
        <p className="mt-5 text-[12px]" style={{ color: 'rgba(255,255,255,0.25)' }}>
          No credit card required. Cancel any time.
        </p>
      </div>
    </section>
  );
};

export default CTABottom;
