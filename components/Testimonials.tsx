'use client';

import React from 'react';
import { motion } from 'motion/react';

const testimonials = [
  {
    text: '"Refyne replaced three different tools we were using. Attendance, parent comms, and class management — all in one place."',
    name: 'Sarah Johnson',
    role: 'Head Teacher, Bright Minds Academy',
  },
  {
    text: '"The parent portal alone saved us hours each week. Parents stopped calling to ask about attendance — they just check the app."',
    name: 'Mohammed Ali',
    role: 'Director, Al-Noor Learning Centre',
  },
  {
    text: '"Setting up was surprisingly quick. We had the whole team onboarded within a day and parents connected within the week."',
    name: 'Emily Chen',
    role: 'Admin Manager, Sunrise Tuition',
  },
  {
    text: '"I can finally see real-time data on how our classes are performing. The dashboard is genuinely useful, not just pretty."',
    name: 'David Okonkwo',
    role: 'Principal, Harmony Education Centre',
  },
  {
    text: '"We used to track everything on paper registers. Refyne digitised our whole operation and we haven\'t looked back."',
    name: 'Fatima Begum',
    role: 'Founder, Crescent Academy',
  },
  {
    text: '"The attendance tracking is spot on. Teachers mark it in seconds and I get full reports without chasing anyone."',
    name: 'James Patterson',
    role: 'Operations Lead, Summit Learning Hub',
  },
  {
    text: '"Parents love the updates they get. It built so much more trust between us and the families we serve."',
    name: 'Aisha Rahman',
    role: 'Centre Manager, Iqra Institute',
  },
  {
    text: '"We went from managing 3 classes to 12 without adding any admin overhead. Refyne scales beautifully."',
    name: 'Thomas Wright',
    role: 'Co-Founder, Excel Tutors',
  },
  {
    text: '"Finally a platform that understands supplementary education. It\'s not trying to be a school MIS — it\'s built for us."',
    name: 'Priya Patel',
    role: 'Director, Vidya Learning Centre',
  },
];

const col1 = testimonials.slice(0, 3);
const col2 = testimonials.slice(3, 6);
const col3 = testimonials.slice(6, 9);

const TestimonialsColumn = ({
  testimonials,
  className,
  duration = 15,
}: {
  testimonials: typeof col1;
  className?: string;
  duration?: number;
}) => (
  <div className={`overflow-hidden ${className || ''}`}>
    <motion.div
      animate={{ translateY: '-50%' }}
      transition={{
        duration,
        repeat: Infinity,
        ease: 'linear',
        repeatType: 'loop',
      }}
      className="flex flex-col gap-5 pb-5"
    >
      {[...Array(2)].map((_, loopIndex) => (
        <React.Fragment key={loopIndex}>
          {testimonials.map((t, i) => (
            <div
              key={`${loopIndex}-${i}`}
              className="rounded-2xl border p-8 max-w-xs w-full"
              style={{
                backgroundColor: '#ffffff',
                borderColor: '#e8e5ea',
                boxShadow: '0 4px 16px rgba(82, 47, 128, 0.06)',
              }}
            >
              <p className="text-[14px] leading-[1.65]" style={{ color: '#3d393f' }}>
                {t.text}
              </p>
              <div className="flex items-center gap-3 mt-5">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-[12px] font-semibold flex-shrink-0"
                  style={{ backgroundColor: '#e9e4f0', color: '#522F80' }}
                >
                  {t.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="text-[13px] font-semibold leading-tight" style={{ color: '#1a161c' }}>{t.name}</p>
                  <p className="text-[12px] leading-tight" style={{ color: '#9a969c' }}>{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </React.Fragment>
      ))}
    </motion.div>
  </div>
);

const Testimonials = () => {
  return (
    <section className="relative py-16 md:py-10 overflow-hidden" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="max-w-[1250px] mx-auto px-5">
        {/* Header */}
        <div className="max-w-[600px] mb-12 md:mb-16">
          <h2 
            className="text-[1.75rem] sm:text-[2.25rem] md:text-[2.75rem] font-bold leading-[1.1] tracking-[-0.02em] mb-4"
            style={{ color: 'var(--color-purple-800)' }}
          >
            Trusted by education providers.
          </h2>
          <p
            className="text-[15px] md:text-[17px] leading-[1.6]"
            style={{ color: 'var(--internal-color-accent-foreground)' }}
          >
            See what learning centres, tuition providers, and academies have to say about Refyne.
          </p>
        </div>

        {/* Three scrolling columns */}
        <div className="flex mt-10 justify-left gap-14 max-h-[600px] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)]">
          <TestimonialsColumn testimonials={col1} duration={18} className="hidden md:block" />
          <TestimonialsColumn testimonials={col2} duration={14} />
          <TestimonialsColumn testimonials={col3} duration={16} className="hidden lg:block" />
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
