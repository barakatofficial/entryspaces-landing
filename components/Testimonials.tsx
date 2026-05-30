'use client';

import React from 'react';
import { motion } from 'motion/react';

const testimonials = [
  {
    text: '"We replaced three different tools with TuitionSpace. Attendance, parent comms, and invoicing — all in one place. The admin overhead dropped significantly in the first week."',
    name: 'Sarah Johnson',
    role: 'Head Teacher, Westfield Learning Centre',
  },
  {
    text: '"The parent portal alone changed everything. Parents stopped messaging to ask about attendance because they can just check it themselves."',
    name: 'Ahmed Hassan',
    role: 'Director, Bright Futures Academy',
  },
  {
    text: '"I was sceptical about switching from spreadsheets. Setup took less than a day and the team was onboarded within a week. Wish I\'d done it sooner."',
    name: 'Emily Chen',
    role: 'Admin Manager, StudyPoint Tuition',
  },
  {
    text: '"The revenue forecasting is the feature I didn\'t know I needed. Seeing projected income based on current enrolments changed how I plan for the next term."',
    name: 'David Okonkwo',
    role: 'Principal, Excel Tuition Centre',
  },
  {
    text: '"We went from paper registers to everything digital in a fortnight. Teachers took to it immediately — marking attendance takes them 30 seconds now."',
    name: 'Rachel Thompson',
    role: 'Founder, The Learning Hub',
  },
  {
    text: '"The at-risk student signals are genuinely useful. We caught two students dropping off in attendance before they actually withdrew. Followed up and kept them both."',
    name: 'James Patterson',
    role: 'Operations Manager, Academy Plus',
  },
  {
    text: '"Parents trust us more because they have visibility. They can see every attendance record, every payment, everything. It removes friction on both sides."',
    name: 'Fatima Begum',
    role: 'Centre Manager, SmartKids Tuition',
  },
  {
    text: '"We scaled from 3 classes to 11 without adding any admin headcount. TuitionSpace handles the operational work that would have required another person."',
    name: 'Thomas Wright',
    role: 'Co-Founder, Knowledge First',
  },
  {
    text: '"Finally a platform that understands what a tuition centre actually is. It\'s not a school and it\'s not a gym — and TuitionSpace is built accordingly."',
    name: 'Priya Patel',
    role: 'Director, MathsGenius Tuition',
  },
];

const col1 = testimonials.slice(0, 3);
const col2 = testimonials.slice(3, 6);
const col3 = testimonials.slice(6, 9);

const TestimonialsColumn = ({
  items,
  className,
  duration = 15,
}: {
  items: typeof col1;
  className?: string;
  duration?: number;
}) => (
  <div className={`overflow-hidden ${className ?? ''}`}>
    <motion.div
      animate={{ translateY: '-50%' }}
      transition={{ duration, repeat: Infinity, ease: 'linear', repeatType: 'loop' }}
      className="flex flex-col gap-4 pb-4"
    >
      {[...Array(2)].map((_, loop) => (
        <React.Fragment key={loop}>
          {items.map((t, i) => (
            <div
              key={`${loop}-${i}`}
              className="rounded-xl border p-5 max-w-xs w-full"
              style={{
                backgroundColor: '#ffffff',
                borderColor: '#E6E6EC',
                boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
              }}
            >
              <p className="text-[13px] leading-[1.65]" style={{ color: '#60646C' }}>{t.text}</p>
              <div className="flex items-center gap-3 mt-4">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-[11px] font-semibold flex-shrink-0"
                  style={{ backgroundColor: '#F3F3F7', color: '#15191E' }}
                >
                  {t.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="text-[12px] font-semibold" style={{ color: '#15191E' }}>{t.name}</p>
                  <p className="text-[11px]" style={{ color: '#8B8D98' }}>{t.role}</p>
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
    <section className="relative py-20 md:py-28 overflow-hidden" style={{ backgroundColor: '#F9F9FB' }}>
      <div className="max-w-[1200px] mx-auto px-5">

        <div className="max-w-[520px] mb-12 md:mb-16">
          <p className="text-[12px] font-semibold uppercase tracking-widest mb-4" style={{ color: '#FF5900' }}>
            From people running tuition centres
          </p>
          <h2
            className="text-[1.9rem] sm:text-[2.5rem] md:text-[2.75rem] font-bold leading-[1.1] tracking-[-0.025em]"
            style={{ color: '#15191E' }}
          >
            What changes when the admin handles itself.
          </h2>
        </div>

        <div
          className="flex justify-center gap-4 md:gap-8 max-h-[520px] md:max-h-[600px] overflow-hidden"
          style={{ maskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)', WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)' }}
        >
          <TestimonialsColumn items={col1} duration={20} className="hidden md:block" />
          <TestimonialsColumn items={col2} duration={16} />
          <TestimonialsColumn items={col3} duration={18} className="hidden lg:block" />
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
