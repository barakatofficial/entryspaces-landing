'use client';

import { useState, useEffect } from 'react';

const features = [
  {
    title: 'Manage',
    description: 'Organise students, classes, and teachers with an intuitive dashboard built for tuition centres.',
    image: '/dashboard.png',
  },
  {
    title: 'Track',
    description: 'Monitor attendance, progress, and performance with real-time tracking and detailed reports.',
    image: '/attendance.png',
  },
  {
    title: 'Engage',
    description: 'Connect with parents through a dedicated portal with notifications, updates, and communication tools.',
    image: '/dashboard.png',
  },
];

const CYCLE_DURATION = 6000;

const Features = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [shouldAdvance, setShouldAdvance] = useState(false);

  useEffect(() => {
    if (shouldAdvance) {
      setActiveIndex((prev) => (prev + 1) % features.length);
      setProgress(0);
      setShouldAdvance(false);
    }
  }, [shouldAdvance]);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + (50 / CYCLE_DURATION) * 100;
        if (next >= 100) {
          setShouldAdvance(true);
          return 100;
        }
        return next;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [activeIndex]);

  const handleTabClick = (index: number) => {
    setActiveIndex(index);
    setProgress(0);
  };

  return (
    <section id="features" className="relative py-20 md:py-28 overflow-hidden" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="max-w-[1250px] mx-auto px-5">
        {/* Header */}
        <div className="mb-12 md:mb-16 max-w-[600px]">
          <h2
            className="text-[1.75rem] sm:text-[2.25rem] md:text-[2.75rem] font-bold leading-[1.1] tracking-[-0.02em] mb-4"
            style={{ color: 'var(--color-purple-800)' }}
          >
            Tuition management, simplified.
          </h2>
          <p
            className="text-[15px] md:text-[17px] leading-[1.6]"
            style={{ color: 'var(--internal-color-accent-foreground)' }}
          >
            Everything your tuition centre needs — from enrolment to engagement — in one place.
          </p>
        </div>

        {/* Screenshot wrapper with prop */}
        <div className="relative mb-10 md:mb-14">
          {/* Prop image - behind screenshot, top-right */}
          <img
            src="/prop.jpeg"
            alt=""
            className="hidden md:block absolute -top-32 right-4 w-[320px] lg:w-[400px] h-[380px] lg:h-[460px] object-cover rounded-tl-[20rem] rounded-tr-[20rem]  pointer-events-none select-none"
            style={{ zIndex: 0, transform: 'rotate(90deg) scaleY(-1)' }}
          />

        <div className="relative rounded-2xl overflow-hidden" style={{
          zIndex: 1,
          backgroundColor: 'var(--color-purple-100)',
          border: '1px solid var(--color-purple-200)',
        }}>
          {/* Browser bar */}
          <div className="flex items-center gap-1.5 px-4 py-3" style={{
            borderBottom: '1px solid var(--color-purple-200)',
          }}>
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#ff6058' }} />
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#ffbe2e' }} />
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#25ca40' }} />
          </div>

          {/* Screenshot with crossfade */}
          <div className="relative">
            {features.map((feature, index) => (
              <img
                key={index}
                src={feature.image}
                alt={`Refyne ${feature.title}`}
                className="w-full h-auto block transition-opacity duration-700 ease-in-out"
                style={{
                  opacity: index === activeIndex ? 1 : 0,
                  position: index === 0 ? 'relative' : 'absolute',
                  top: 0,
                  left: 0,
                }}
              />
            ))}
            {/* Bottom fade */}
            <div
              className="absolute bottom-0 left-0 right-0 h-32 md:h-48 pointer-events-none z-10"
              style={{
                background: 'linear-gradient(180deg, transparent 0%, var(--color-purple-100) 100%)',
              }}
            />
          </div>
        </div>
        </div>

        {/* Feature Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={index}
                onClick={() => handleTabClick(index)}
                className="text-left py-5 transition-all duration-300"
                style={{
                  borderTop: '2px solid transparent',
                }}
              >
                {/* Progress bar */}
                <div
                  className="h-[2px] mb-5 rounded-full overflow-hidden"
                  style={{
                    backgroundColor: isActive
                      ? 'rgba(82, 47, 128, 0.15)'
                      : 'var(--color-purple-200)',
                  }}
                >
                  {isActive && (
                    <div
                      className="h-full rounded-full"
                      style={{
                        backgroundColor: 'var(--color-purple-600)',
                        width: `${progress}%`,
                        transition: 'width 50ms linear',
                      }}
                    />
                  )}
                </div>

                <h3
                  className="text-[15px] md:text-[16px] font-semibold mb-2 transition-colors duration-300"
                  style={{
                    color: isActive
                      ? 'var(--color-purple-800)'
                      : 'var(--internal-color-caption-foreground)',
                  }}
                >
                  {feature.title}
                </h3>
                <p
                  className="text-[14px] md:text-[15px] leading-[1.6] transition-colors duration-300"
                  style={{
                    color: isActive
                      ? 'var(--internal-color-accent-foreground)'
                      : 'var(--internal-color-disabled-foreground)',
                  }}
                >
                  {feature.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
