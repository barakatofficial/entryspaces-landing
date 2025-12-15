'use client';

import { useEffect, useRef, useState } from 'react';

const BentoFeatures = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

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
      className="relative w-full py-20 md:py-24"
      style={{ backgroundColor: 'var(--bg-primary)' }}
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
        {/* Section Header - Left aligned paragraph */}
        <div className="mb-16 px-4 md:px-0">
          <p className="text-[18px] md:text-[25px] leading-[1.6] max-w-[1000px]" style={{ color: 'var(--text-secondary)' }}>
            <span className="font-bold">Powerful features.</span> Designed specifically for Islamic education management. Everything you need to streamline operations and engage your community.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="relative">
          {/* Diagonal stripe background - left side only */}
          <div className="hidden lg:block absolute left-0 top-0 bottom-0 w-[80px]" style={{
            color: 'var(--internal-color-subtle-stroke)',
            backgroundImage: 'repeating-linear-gradient(125deg, transparent, transparent 6px, currentcolor 6px, currentcolor 7px)'
          }}></div>

          {/* Diagonal stripe background - right side only */}
          <div className="hidden lg:block absolute right-0 top-0 bottom-0 w-[80px]" style={{
            color: 'var(--internal-color-subtle-stroke)',
            backgroundImage: 'repeating-linear-gradient(125deg, transparent, transparent 6px, currentcolor 6px, currentcolor 7px)'
          }}></div>

          {/* Grid container with grey gaps */}
          <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-px p-px" style={{
            backgroundColor: '#E4E7EC'
          }}>
            {/* Student Management - Large Card (spans 2 columns) */}
            <div
              className={`lg:col-span-2 p-6 md:p-8 lg:p-12 min-h-[240px] md:min-h-[280px] transition-all duration-300 hover:bg-opacity-80 cursor-pointer group ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{
                backgroundColor: 'var(--bg-primary)',
                transitionDelay: '0ms'
              }}
            >
              <div className="text-[11px] md:text-[12px] font-medium mb-3 md:mb-4" style={{ color: 'var(--internal-color-tertiary-foreground)' }}>
                STUDENT MANAGEMENT
              </div>
              <h3 className="text-[20px] md:text-[24px] lg:text-[28px] font-semibold mb-3 md:mb-4" style={{ color: 'var(--text-primary)' }}>
                Comprehensive student profiles
              </h3>
              <p className="text-[14px] md:text-[15px] lg:text-[16px] leading-[1.6]" style={{ color: 'var(--text-secondary)' }}>
                Track attendance, progress, and detailed academic records all in one place. Get insights into each student's journey.
              </p>
            </div>

            {/* Attendance Tracking - Small Card */}
            <div
              className={`p-6 md:p-8 lg:p-12 min-h-[240px] md:min-h-[280px] transition-all duration-300 hover:bg-opacity-80 cursor-pointer group ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{
                backgroundColor: 'var(--bg-primary)',
                transitionDelay: '100ms'
              }}
            >
              <div className="text-[11px] md:text-[12px] font-medium mb-3 md:mb-4" style={{ color: 'var(--internal-color-tertiary-foreground)' }}>
                ATTENDANCE
              </div>
              <h3 className="text-[20px] md:text-[22px] lg:text-[24px] font-semibold mb-3 md:mb-4" style={{ color: 'var(--text-primary)' }}>
                Smart tracking
              </h3>
              <p className="text-[14px] md:text-[15px] lg:text-[16px] leading-[1.6]" style={{ color: 'var(--text-secondary)' }}>
                Automated attendance with pattern recognition and alerts.
              </p>
            </div>

            {/* Parent Portal - Small Card */}
            <div
              className={`p-6 md:p-8 lg:p-12 min-h-[240px] md:min-h-[280px] transition-all duration-300 hover:bg-opacity-80 cursor-pointer group ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{
                backgroundColor: 'var(--bg-primary)',
                transitionDelay: '200ms'
              }}
            >
              <div className="text-[11px] md:text-[12px] font-medium mb-3 md:mb-4" style={{ color: 'var(--internal-color-tertiary-foreground)' }}>
                PARENT PORTAL
              </div>
              <h3 className="text-[20px] md:text-[22px] lg:text-[24px] font-semibold mb-3 md:mb-4" style={{ color: 'var(--text-primary)' }}>
                Stay connected
              </h3>
              <p className="text-[14px] md:text-[15px] lg:text-[16px] leading-[1.6]" style={{ color: 'var(--text-secondary)' }}>
                Real-time updates and transparent communication.
              </p>
            </div>

            {/* Analytics & Reports - Large Card (spans 2 columns) */}
            <div
              className={`lg:col-span-2 p-6 md:p-8 lg:p-12 min-h-[240px] md:min-h-[280px] transition-all duration-300 hover:bg-opacity-80 cursor-pointer group ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{
                backgroundColor: 'var(--bg-primary)',
                transitionDelay: '300ms'
              }}
            >
              <div className="text-[11px] md:text-[12px] font-medium mb-3 md:mb-4" style={{ color: 'var(--internal-color-tertiary-foreground)' }}>
                ANALYTICS
              </div>
              <h3 className="text-[20px] md:text-[24px] lg:text-[28px] font-semibold mb-3 md:mb-4" style={{ color: 'var(--text-primary)' }}>
                Data-driven insights
              </h3>
              <p className="text-[14px] md:text-[15px] lg:text-[16px] leading-[1.6]" style={{ color: 'var(--text-secondary)' }}>
                Customizable reports, trend analysis, and performance metrics at your fingertips. Make informed decisions.
              </p>
            </div>

            {/* Communication - Full Width (spans all 3 columns) */}
            <div
              className={`lg:col-span-3 p-6 md:p-8 lg:p-12 min-h-[240px] md:min-h-[280px] transition-all duration-300 hover:bg-opacity-80 cursor-pointer group ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{
                backgroundColor: 'var(--bg-primary)',
                transitionDelay: '400ms'
              }}
            >
              <div className="text-[11px] md:text-[12px] font-medium mb-3 md:mb-4" style={{ color: 'var(--internal-color-tertiary-foreground)' }}>
                COMMUNICATION
              </div>
              <h3 className="text-[20px] md:text-[24px] lg:text-[28px] font-semibold mb-3 md:mb-4" style={{ color: 'var(--text-primary)' }}>
                Seamless notifications & messaging
              </h3>
              <p className="text-[14px] md:text-[15px] lg:text-[16px] leading-[1.6]" style={{ color: 'var(--text-secondary)' }}>
                Keep everyone informed with instant notifications, SMS, email, and in-app messaging. Streamline communication with parents, teachers, and students.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BentoFeatures;
