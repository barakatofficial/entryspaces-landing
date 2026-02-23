'use client';

const CTA = () => {
  return (
    <section className="relative overflow-hidden py-12 md:py-16" style={{ backgroundColor: '#08060d' }}>

      {/* Background image with purple hue shift */}
      <img
        src="/cta-bg.avif"
        alt=""
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        style={{ filter: 'hue-rotate(260deg) saturate(1.2)', opacity: 0.4 }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-[900px] mx-auto px-5 text-center flex flex-col items-center justify-center">
        <h2
          className="text-[2rem] sm:text-[2.5rem] md:text-[3.25rem] lg:text-[3.75rem] font-bold leading-[1.1] tracking-[-0.03em] mb-5"
          style={{ color: '#ffffff' }}
        >
          Refyne automates the busywork, so you can focus on educating.
        </h2>
        <p
          className="text-[15px] md:text-[17px] leading-[1.6] max-w-[560px] mx-auto mb-8"
          style={{ color: 'rgba(255, 255, 255, 0.6)' }}
        >
          Get back to what matters — teaching students, engaging parents, and growing your institution. Let Refyne handle the rest.
        </p>
      </div>
    </section>
  );
};

export default CTA;
