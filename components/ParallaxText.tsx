'use client';

import { useEffect, useRef } from 'react';

const ParallaxText = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current || !textRef.current) return;

      const section = sectionRef.current;
      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Calculate scroll progress: 0 when section enters viewport, 1 when it exits
      const sectionTop = rect.top;
      const sectionHeight = rect.height;

      // Progress from 0 to 1 as we scroll through the entire section
      const scrollProgress = Math.max(0, Math.min(1,
        (windowHeight - sectionTop) / sectionHeight
      ));

      // Update each character based on scroll position
      const chars = textRef.current.querySelectorAll('.char');
      chars.forEach((char, index) => {
        const charProgress = index / chars.length;

        // Reveal characters progressively as we scroll
        if (scrollProgress > charProgress) {
          (char as HTMLElement).style.color = 'var(--internal-color-primary-foreground)';
        } else {
          (char as HTMLElement).style.color = 'var(--internal-color-disabled-foreground)';
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial call

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const text = "Madarisuna empowers Islamic education institutions with modern tools to manage students, engage parents, and streamline operations—all in one beautiful platform.";

  return (
    <section
      ref={sectionRef}
      className="relative w-full -mt-24 z-0 border-b"
      style={{
        minHeight: '200vh',
        borderColor: 'var(--internal-color-subtle-stroke)'
      }}
    >
      {/* Background container with dots - contained within borders */}
      <div className="absolute inset-0 max-w-[1600px] mx-auto">
        <div className="absolute top-0 bottom-0 left-6 md:left-12 lg:left-16 right-6 md:right-12 lg:right-16" style={{
          backgroundColor: 'var(--internal-color-secondary-background)',
          backgroundImage: 'radial-gradient(circle, var(--internal-color-default-stroke) 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }}></div>
      </div>

      {/* Vertical border lines */}
      <div className="absolute inset-0 max-w-[1600px] mx-auto pointer-events-none">
        {/* Left border */}
        <div className="absolute left-6 md:left-12 lg:left-16 top-0 bottom-0 w-px hidden md:block" style={{
          backgroundColor: 'var(--internal-color-subtle-stroke)'
        }}></div>

        {/* Right border */}
        <div className="absolute right-6 md:right-12 lg:right-16 top-0 bottom-0 w-px hidden md:block" style={{
          backgroundColor: 'var(--internal-color-subtle-stroke)'
        }}></div>
      </div>

      <div className="sticky top-1/2 -translate-y-1/2 max-w-[1200px] mx-auto px-6 md:px-12 lg:px-16">
        <p
          ref={textRef}
          className="text-[2rem] md:text-[2.5rem] lg:text-[3rem] font-medium leading-[1.3] tracking-[-0.02em] text-center"
        >
          {text.split('').map((char, index) => (
            <span
              key={index}
              className="char transition-colors duration-150 ease-out"
              style={{
                color: 'var(--internal-color-disabled-foreground)'
              }}
            >
              {char}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
};

export default ParallaxText;
