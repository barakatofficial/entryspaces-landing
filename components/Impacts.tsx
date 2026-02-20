'use client';

import { useEffect, useRef, useState } from 'react';

const Impacts = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const stats = [
    {
      value: "85%",
      label: "Time saved on admin tasks"
    },
    {
      value: "3x",
      label: "Faster parent communication"
    },
    {
      value: "100%",
      label: "Digital attendance tracking"
    },
    {
      value: "500+",
      label: "Education providers trust Refyne"
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-20 md:py-24 border-b"
      style={{
        backgroundColor: 'var(--bg-primary)',
        borderColor: 'var(--internal-color-subtle-stroke)'
      }}
    >
      {/* Vertical border lines */}
      <div className="absolute inset-0 max-w-[1600px] mx-auto pointer-events-none">
        <div className="absolute left-4 md:left-12 lg:left-16 top-0 bottom-0 w-px" style={{
          backgroundColor: 'var(--internal-color-subtle-stroke)'
        }}></div>
        <div className="absolute right-4 md:right-12 lg:right-16 top-0 bottom-0 w-px" style={{
          backgroundColor: 'var(--internal-color-subtle-stroke)'
        }}></div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 md:px-12 lg:px-16">
        {/* Section Header */}
        <div className="mb-16 px-4 md:px-0">
          <p className="text-[18px] md:text-[25px] leading-[1.6] max-w-[1000px]" style={{ color: 'var(--text-secondary)' }}>
            <span className="font-bold">Real impact.</span> Trusted by education providers across the UK, Refyne delivers measurable results that transform how you manage your institution.
          </p>
        </div>

        {/* Stats Grid - Table Style */}
        <div
          className={`grid grid-cols-2 gap-0 w-full border rounded-lg overflow-hidden transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{
            borderColor: 'var(--internal-color-subtle-stroke)'
          }}
        >
          {stats.map((stat, index) => (
            <div
              key={index}
              className="flex flex-col items-start justify-center p-6 md:p-8 lg:p-10"
              style={{
                backgroundColor: 'var(--internal-color-secondary-background)',
                borderRight: index % 2 === 0 ? '1px solid var(--internal-color-subtle-stroke)' : 'none',
                borderBottom: index < 2 ? '1px solid var(--internal-color-subtle-stroke)' : 'none'
              }}
            >
              {/* Stat Value */}
              <div
                className="text-[40px] md:text-[48px] lg:text-[56px] font-bold leading-none mb-3"
                style={{
                  color: 'var(--color-purple-600)',
                  fontWeight: '700'
                }}
              >
                {stat.value}
              </div>

              {/* Stat Label */}
              <p className="text-[13px] md:text-[14px] lg:text-[15px] leading-[1.5]" style={{ color: 'var(--text-secondary)' }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Impacts;
