'use client';

const CTA = () => {
  return (
    <section className="relative py-16 md:py-20 overflow-hidden" style={{ backgroundColor: '#15191E' }}>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 80% at 50% 50%, rgba(255,89,0,0.07) 0%, transparent 70%)',
        }}
      />
      <div className="relative z-10 max-w-[760px] mx-auto px-5 text-center">
        <h2
          className="text-[1.75rem] sm:text-[2.25rem] md:text-[2.75rem] font-bold leading-[1.1] tracking-[-0.025em] mb-4"
          style={{ color: '#ffffff' }}
        >
          You&apos;re not understaffed. You&apos;re undersystematised.
        </h2>
        <p
          className="text-[15px] md:text-[16px] leading-[1.65] max-w-[520px] mx-auto mb-7"
          style={{ color: 'rgba(255,255,255,0.5)' }}
        >
          Most tuition centres have the same operational bottlenecks. TuitionSpace closes all of them — without adding headcount.
        </p>
        <a
          href="https://app.tuitionspace.co/signup"
          className="inline-flex items-center justify-center px-7 py-3 text-[14px] font-semibold rounded-xl transition-opacity duration-150 hover:opacity-90 active:scale-[0.98]"
          style={{ backgroundColor: '#FF5900', color: '#ffffff' }}
        >
          Start free trial
        </a>
      </div>
    </section>
  );
};

export default CTA;
