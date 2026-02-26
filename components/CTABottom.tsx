'use client';

const CTABottom = () => {
  return (
    <section className="relative overflow-hidden py-12 md:py-16" style={{ backgroundColor: '#0a0515' }}>

      {/* Background image */}
      <img
        src="/bg.jpeg"
        alt=""
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />

      {/* Content */}
      <div className="relative z-10 max-w-[900px] mx-auto px-5 text-center flex flex-col items-center justify-center">
        <h2
          className="text-[1.75rem] sm:text-[2.5rem] md:text-[3.25rem] lg:text-[3.75rem] font-bold leading-[1.1] tracking-[-0.03em] mb-5"
          style={{ color: '#ffffff' }}
        >
          Start managing smarter today.
        </h2>
        <p
          className="text-[15px] md:text-[17px] leading-[1.6] max-w-[560px] mx-auto mb-6"
          style={{ color: 'rgba(255, 255, 255, 0.6)' }}
        >
          Join learning centres across the UK already using Refyne to manage students, track attendance, and engage parents — all from one platform.
        </p>
        <a
          href="https://app.refyne.so/signup"
          className="flip-btn inline-flex items-center justify-center px-8 py-3 text-[14px] font-semibold rounded-xl transition-shadow duration-300 hover:shadow-lg active:scale-[0.97]"
          style={{ backgroundColor: '#ffffff', color: 'var(--color-purple-600)' }}
        >
          <span className="flip-btn-inner">
            <span className="flip-btn-text">Get Started</span>
            <span className="flip-btn-text">Get Started</span>
          </span>
        </a>
      </div>
    </section>
  );
};

export default CTABottom;
