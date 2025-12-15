'use client';

import { useEffect, useRef, useState } from 'react';

const PainPoints = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const painPoints = [
    {
      number: "01",
      title: "Manual tracking & paperwork",
      description: "Drowning in spreadsheets and paper records? Losing track of attendance, grades, and student progress across scattered files wastes precious time."
    },
    {
      number: "02",
      title: "Parent communication challenges",
      description: "Struggling to keep parents informed and engaged? Phone calls, text messages, and paper notices create inconsistent communication."
    },
    {
      number: "03",
      title: "Time-consuming admin tasks",
      description: "Teachers spending hours on administrative work instead of teaching? Manual processes drain energy and reduce teaching quality."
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
      className="relative w-full py-20 md:py-32 border-b"
      style={{
        backgroundColor: 'var(--bg-primary)',
        borderColor: 'var(--internal-color-subtle-stroke)'
      }}
    >
      {/* Vertical border lines */}
      <div className="absolute inset-0 max-w-[1600px] mx-auto pointer-events-none z-20">
        <div className="absolute left-4 md:left-12 lg:left-16 top-0 bottom-0 w-px" style={{
          backgroundColor: 'var(--internal-color-subtle-stroke)'
        }}></div>
        <div className="absolute right-4 md:right-12 lg:right-16 top-0 bottom-0 w-px" style={{
          backgroundColor: 'var(--internal-color-subtle-stroke)'
        }}></div>
      </div>

      {/* Grey background - contained within vertical lines */}
      <div className="absolute inset-0 max-w-[1600px] mx-auto">
        <div
          className="absolute top-0 bottom-0 left-4 md:left-12 lg:left-16 right-4 md:right-12 lg:right-16"
          style={{
            backgroundColor: 'var(--bg-secondary)'
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 md:px-12 lg:px-16">
        {/* Section Header */}
        <div className="mb-12 md:mb-20 px-4 md:px-0">
          <p className="text-[16px] md:text-[20px] lg:text-[25px] leading-[1.6] max-w-[1000px]" style={{ color: 'var(--text-secondary)' }}>
            <span className="font-bold">Common challenges we solve.</span> Running a madrasah shouldn't be this difficult.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 gap-6 md:gap-8 px-4 md:px-0">
          {painPoints.map((point, index) => (
            <div
              key={index}
              className={`transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{
                transitionDelay: `${index * 150}ms`
              }}
            >
              <div
                className="w-full p-6 md:p-10 lg:p-12 rounded-lg hover:shadow-lg transition-shadow duration-300"
                style={{
                  backgroundColor: 'var(--bg-primary)',
                  border: '1px solid var(--internal-color-subtle-stroke)',
                  boxShadow: '0 4px 24px rgba(0, 0, 0, 0.04)'
                }}
              >
                {/* Number with animation */}
                <div
                  className="text-[40px] md:text-[48px] lg:text-[56px] font-bold leading-none mb-3 md:mb-4 transition-transform duration-500 hover:scale-110"
                  style={{
                    color: 'var(--internal-color-subtle-stroke)',
                    fontWeight: '700',
                    display: 'inline-block'
                  }}
                >
                  {point.number}
                </div>

                {/* Title */}
                <h3 className="text-[20px] md:text-[24px] lg:text-[28px] font-semibold mb-3 md:mb-4" style={{ color: 'var(--text-primary)' }}>
                  {point.title}
                </h3>

                {/* Description */}
                <p className="text-[14px] md:text-[16px] lg:text-[18px] leading-[1.6]" style={{ color: 'var(--text-secondary)' }}>
                  {point.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PainPoints;
