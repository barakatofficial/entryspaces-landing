'use client';

import { useState, useEffect } from 'react';

const features = [
  {
    label: 'Attendance',
    before: 'Chase teachers for registers. Reconcile them at the end of the day. Chase again for the ones that are missing.',
    after: 'Teachers open the app, mark attendance in 30 seconds. You see it update before the class is over. No chasing, no end-of-day reconciliation, no gaps.',
    image: '/attendance.png',
  },
  {
    label: 'Payments',
    before: 'Generate invoices manually. Send reminders. Follow up when they\'re ignored. Answer calls from parents asking what they owe.',
    after: 'Every invoice, every payment, every outstanding balance in one view. Parents see their own status — they stop asking because they already know.',
    image: '/dashboard.png',
  },
  {
    label: 'Analytics',
    before: 'No reliable data. Gut feeling on which classes are working. Realise a student dropped out two weeks after they stopped showing up.',
    after: 'Know which students are at risk of leaving before they leave. See revenue forecasts based on current enrolment. Spot which classes are underperforming and why.',
    image: '/dashboard.png',
  },
];

const CYCLE = 6000;

const Features = () => {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [advance, setAdvance] = useState(false);

  useEffect(() => {
    if (advance) {
      setActive((p) => (p + 1) % features.length);
      setProgress(0);
      setAdvance(false);
    }
  }, [advance]);

  useEffect(() => {
    const iv = setInterval(() => {
      setProgress((p) => {
        const next = p + (50 / CYCLE) * 100;
        if (next >= 100) { setAdvance(true); return 100; }
        return next;
      });
    }, 50);
    return () => clearInterval(iv);
  }, [active]);

  return (
    <section id="features" className="relative py-20 md:py-28" style={{ backgroundColor: '#F9F9FB' }}>
      <div className="max-w-[1200px] mx-auto px-5">

        {/* Header */}
        <div className="mb-12 md:mb-16 max-w-[560px]">
          <p className="text-[12px] font-semibold uppercase tracking-widest mb-4" style={{ color: '#FF5900' }}>
            Before &amp; after
          </p>
          <h2
            className="text-[1.9rem] sm:text-[2.5rem] md:text-[2.75rem] font-bold leading-[1.1] tracking-[-0.025em] mb-4"
            style={{ color: '#15191E' }}
          >
            What changes when you stop doing it manually.
          </h2>
          <p className="text-[15px] md:text-[16px] leading-[1.65]" style={{ color: '#60646C' }}>
            The feature is the mechanism. The copy below is the outcome it changes.
          </p>
        </div>

        {/* Screenshot */}
        <div className="relative mb-10 md:mb-14">
          <div
            className="relative rounded-xl overflow-hidden border"
            style={{ backgroundColor: '#F3F3F7', borderColor: '#E6E6EC' }}
          >
            {/* Browser chrome */}
            <div className="flex items-center gap-1.5 px-4 py-3" style={{ borderBottom: '1px solid #E6E6EC' }}>
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#ff6058' }} />
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#ffbe2e' }} />
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#25ca40' }} />
            </div>
            <div className="relative">
              {features.map((f, i) => (
                <img
                  key={i}
                  src={f.image}
                  alt={`TuitionSpace ${f.label}`}
                  className="w-full h-auto block transition-opacity duration-700 ease-in-out"
                  style={{
                    opacity: i === active ? 1 : 0,
                    position: i === 0 ? 'relative' : 'absolute',
                    top: 0,
                    left: 0,
                  }}
                />
              ))}
              <div
                className="absolute bottom-0 left-0 right-0 h-32 md:h-48 pointer-events-none z-10"
                style={{ background: 'linear-gradient(to bottom, transparent, #F3F3F7)' }}
              />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {features.map((f, i) => {
            const isActive = i === active;
            return (
              <button
                key={i}
                onClick={() => { setActive(i); setProgress(0); }}
                className="text-left py-4 transition-all duration-200"
              >
                {/* Progress bar */}
                <div
                  className="h-[2px] mb-5 rounded-full overflow-hidden"
                  style={{ backgroundColor: isActive ? 'rgba(255,89,0,0.15)' : '#E6E6EC' }}
                >
                  {isActive && (
                    <div
                      className="h-full rounded-full"
                      style={{ backgroundColor: '#FF5900', width: `${progress}%`, transition: 'width 50ms linear' }}
                    />
                  )}
                </div>
                <h3
                  className="text-[15px] font-semibold mb-3 transition-colors duration-200"
                  style={{ color: isActive ? '#15191E' : '#8B8D98' }}
                >
                  {f.label}
                </h3>
                {isActive && (
                  <div className="space-y-3">
                    <div className="flex items-start gap-2">
                      <span className="mt-1 text-[10px] font-bold uppercase tracking-wide flex-shrink-0" style={{ color: '#DC2626' }}>Before</span>
                      <p className="text-[13px] leading-[1.55]" style={{ color: '#60646C' }}>{f.before}</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="mt-1 text-[10px] font-bold uppercase tracking-wide flex-shrink-0" style={{ color: '#16A34A' }}>After</span>
                      <p className="text-[13px] leading-[1.55]" style={{ color: '#60646C' }}>{f.after}</p>
                    </div>
                  </div>
                )}
                {!isActive && (
                  <p className="text-[13px] leading-[1.55]" style={{ color: '#8B8D98' }}>
                    {f.before.split('.')[0]}.
                  </p>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
