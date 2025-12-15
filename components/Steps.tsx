'use client';

import { useEffect, useRef, useState } from 'react';

const Steps = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const steps = [
    {
      number: "01",
      title: "Setup madrasah",
      description: "Create your madrasah profile with basic information and organizational structure."
    },
    {
      number: "02",
      title: "Add details",
      description: "Import or add students, teachers, classes, and curriculum details to your system."
    },
    {
      number: "03",
      title: "Manage",
      description: "Track attendance, monitor progress, communicate with parents, and run your madrasah efficiently."
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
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
      className="relative w-full py-20 md:py-24 border-t border-b"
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
            <span className="font-bold">Get started in three simple steps.</span> From setup to daily management, we've made it effortless.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 px-4 md:px-0">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`relative transition-all duration-700 hover:scale-105 cursor-pointer group ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{
                transitionDelay: `${index * 150}ms`
              }}
            >
              {/* Step Number */}
              <div
                className="text-[56px] md:text-[72px] lg:text-[80px] font-bold leading-none mb-4 group-hover:text-opacity-50 transition-opacity"
                style={{
                  color: 'var(--internal-color-subtle-stroke)',
                  fontWeight: '700'
                }}
              >
                {step.number}
              </div>

              {/* Step Title */}
              <h3 className="text-[20px] md:text-[22px] lg:text-[24px] font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
                {step.title}
              </h3>

              {/* Step Description */}
              <p className="text-[14px] md:text-[15px] lg:text-[16px] leading-[1.6]" style={{ color: 'var(--text-secondary)' }}>
                {step.description}
              </p>

              {/* Connecting Line (desktop only, not on last item) */}
              {index < steps.length - 1 && (
                <div
                  className="hidden md:block absolute top-[32px] lg:top-[40px] left-[calc(100%+24px)] w-[48px] h-px"
                  style={{ backgroundColor: 'var(--internal-color-subtle-stroke)' }}
                ></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Steps;
