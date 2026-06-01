'use client';

const Hero = () => {
  return (
    <section
      className="relative overflow-hidden"
      style={{ backgroundColor: '#15191E' }}
    >
      {/* Subtle radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(255, 89, 0, 0.08) 0%, transparent 70%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-5 pt-36 sm:pt-40 md:pt-44 pb-12 md:pb-14">

        {/* Eyebrow */}
        <div className="text-left md:text-center mb-6 animate-fadeInUp" style={{ animationDelay: '0ms' }}>
          <span
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-[12px] font-medium"
            style={{
              backgroundColor: 'rgba(255,255,255,0.06)',
              color: 'rgba(255,255,255,0.5)',
              border: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF5900] inline-block" />
            For tuition centres and independent tutors
          </span>
        </div>

        {/* Headline */}
        <h1
          className="text-left md:text-center text-[2.5rem] sm:text-[3rem] md:text-[3.75rem] lg:text-[4.25rem] font-bold leading-[1.08] tracking-[-0.03em] max-w-[720px] md:mx-auto animate-fadeInUp"
          style={{ color: '#ffffff', animationDelay: '80ms' }}
        >
          Run your tuition centre without the admin overhead.
        </h1>

        {/* Subheadline */}
        <p
          className="mt-6 max-w-[460px] md:max-w-[540px] text-left md:text-center text-[15px] sm:text-[16px] md:text-[17px] leading-[1.65] md:mx-auto animate-fadeInUp"
          style={{ color: 'rgba(255,255,255,0.5)', animationDelay: '160ms' }}
        >
          Teachers mark their own attendance. Parents see their own payment status. You see everything in real time. TuitionSpace moves the operational work from your inbox to the platform.
        </p>

        {/* CTAs */}
        <div
          className="flex flex-wrap items-center justify-start md:justify-center gap-3 mt-10 animate-fadeInUp"
          style={{ animationDelay: '240ms' }}
        >
          <a
            href="https://app.tuitionspace.co/signup"
            className="inline-flex items-center justify-center px-7 py-3 text-[14px] font-semibold rounded-lg transition-opacity duration-150 hover:opacity-90 active:scale-[0.98]"
            style={{ backgroundColor: '#FF5900', color: '#ffffff' }}
          >
            Start free trial
          </a>
          <a
            href="https://calendly.com/barak-kuchai/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-7 py-3 text-[14px] font-semibold rounded-lg transition-opacity duration-150 hover:opacity-80 active:scale-[0.98]"
            style={{
              backgroundColor: 'rgba(255,255,255,0.07)',
              color: 'rgba(255,255,255,0.75)',
              border: '1px solid rgba(255,255,255,0.12)',
            }}
          >
            Book a demo
          </a>
        </div>

        {/* Trust line */}
        <p
          className="mt-5 text-left md:text-center text-[13px] animate-fadeInUp"
          style={{ color: 'rgba(255,255,255,0.28)', animationDelay: '280ms' }}
        >
          No credit card required. Cancel any time.
        </p>
      </div>

      {/* Dashboard screenshot */}
      <div
        className="relative z-10 w-full max-w-[1300px] mx-auto px-4 sm:px-5 pb-0 animate-fadeInUp"
        style={{ animationDelay: '360ms' }}
      >
        <div
          className="relative rounded-t-xl overflow-hidden"
          style={{
            backgroundColor: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderBottom: 'none',
            boxShadow: '0 -4px 60px rgba(0,0,0,0.4)',
          }}
        >
          {/* Browser bar */}
          <div
            className="flex items-center gap-1.5 px-4 py-3"
            style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
          >
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: 'rgba(255,255,255,0.15)' }} />
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: 'rgba(255,255,255,0.1)' }} />
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: 'rgba(255,255,255,0.08)' }} />
            <div
              className="ml-3 flex-1 max-w-[240px] h-5 rounded-md text-[11px] flex items-center px-3"
              style={{ backgroundColor: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.2)' }}
            >
              app.tuitionspace.co
            </div>
          </div>
          <img
            src="/dashbaord-v1.png"
            alt="TuitionSpace Dashboard"
            className="w-full h-auto block"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
