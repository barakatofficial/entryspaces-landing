'use client';

const Hero = () => {
  return (
    <section className="relative overflow-hidden" style={{ backgroundColor: '#0a0515' }}>
      {/* Background image */}
      <img
        src="/bg.jpeg"
        alt=""
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />

      {/* Content */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-5 pt-40 sm:pt-44 md:pt-48 pb-14 md:pb-14">

        {/* Eyebrow */}
        <div className="text-left md:text-center mb-6 animate-fadeInUp" style={{ animationDelay: '0ms' }}>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[12px] sm:text-[13px] font-medium" style={{
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            color: 'rgba(255, 255, 255, 0.7)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
          }}>
            Tuition centre management, refined
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-left md:text-center text-[2.5rem] sm:text-[3rem] md:text-[3.5rem] lg:text-[4rem] font-bold leading-[1.1] tracking-[-0.03em] max-w-[700px] md:mx-auto animate-fadeInUp" style={{
          color: '#ffffff',
          animationDelay: '100ms'
        }}>
          The smarter way to run your tuition centre.
        </h1>

        {/* Subheadline */}
        <p className="mt-6 max-w-[420px] md:max-w-[500px] text-left md:text-center text-[15px] sm:text-[16px] md:text-[17px] leading-[1.6] md:mx-auto animate-fadeInUp" style={{
          color: 'rgba(255, 255, 255, 0.55)',
          animationDelay: '200ms'
        }}>
          Tuition management software that handles students, attendance, and parent communication — so you can focus on teaching.
        </p>

        {/* CTAs */}
        <div className="flex items-center justify-start md:justify-center gap-3 mt-10 animate-fadeInUp" style={{ animationDelay: '300ms' }}>
          <a
            href="https://app.refyne.so/signup"
            className="flip-btn inline-flex items-center justify-center px-7 py-3 text-[15px] font-semibold rounded-xl transition-shadow duration-300 hover:shadow-lg active:scale-[0.97]"
            style={{ backgroundColor: '#ffffff', color: 'var(--color-purple-700)' }}
          >
            <span className="flip-btn-inner">
              <span className="flip-btn-text">Get Started</span>
              <span className="flip-btn-text">Get Started</span>
            </span>
          </a>
          <a
            href="https://calendly.com/barak-kuchai/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="flip-btn inline-flex items-center justify-center px-7 py-3 text-[15px] font-semibold rounded-xl transition-shadow duration-300 hover:shadow-md active:scale-[0.97]"
            style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', color: '#ffffff', border: '1px solid rgba(255, 255, 255, 0.2)' }}
          >
            <span className="flip-btn-inner">
              <span className="flip-btn-text">Book Demo</span>
              <span className="flip-btn-text">Book Demo</span>
            </span>
          </a>
        </div>
      </div>

      {/* Screenshot - Full Width */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 sm:px-5 pb-20 md:pb-20 animate-fadeInUp" style={{ animationDelay: '400ms' }}>
        <div className="relative rounded-2xl overflow-hidden p-2.5 md:p-3" style={{
          backgroundColor: 'rgba(255, 255, 255, 0.08)',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3), 0 8px 24px rgba(0, 0, 0, 0.2)',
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
