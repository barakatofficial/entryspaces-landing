'use client';

import { useState } from 'react';

const faqs = [
  {
    q: 'We already use spreadsheets and it works fine.',
    a: 'Spreadsheets work until someone is off sick, a parent asks a question you can\'t answer without opening three files, or you try to scale past 50 students. The real cost of spreadsheets isn\'t the tool — it\'s the time spent maintaining them, and the single point of failure when the person who built them leaves. TuitionSpace doesn\'t require you to trust that the formulas are right.',
  },
  {
    q: 'How hard is it to migrate?',
    a: 'Most centres are fully set up within a day. You add your students, create your classes, and invite your teachers. Parent accounts are created by invitation — you send a link and they register themselves. There\'s no bulk data import required to start, though you can bring your student records across if you want to.',
  },
  {
    q: 'What happens when we grow beyond 30 students?',
    a: 'You upgrade to Centre (£49/month). Your data stays exactly as it is — nothing is lost, nothing needs to be re-entered. The Centre plan removes the student cap and adds analytics, forecasting, direct messaging, and meeting scheduling. Most centres that start on Solo make the switch within the first few months.',
  },
  {
    q: 'Do teachers need training to use it?',
    a: 'Attendance marking takes about 30 seconds and requires no training. Teachers open the app, see their classes, tap each student\'s status. That\'s it. For anything more complex — like managing class details — there\'s in-app guidance. In practice, most teachers need no formal onboarding at all.',
  },
  {
    q: 'Is there a long-term contract?',
    a: 'No. Both plans are month-to-month. Cancel any time — you keep access until the end of your billing period. There are no setup fees, no lock-in, and no hidden costs. iOS and Android apps will be included in your plan at no extra charge when they launch.',
  },
];

const FAQ = () => {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-20 md:py-28" style={{ backgroundColor: '#ffffff' }}>
      <div className="max-w-[760px] mx-auto px-5">

        <div className="mb-12 md:mb-16">
          <p className="text-[12px] font-semibold uppercase tracking-widest mb-4" style={{ color: '#FF5900' }}>
            Common questions
          </p>
          <h2
            className="text-[1.9rem] sm:text-[2.5rem] md:text-[2.75rem] font-bold leading-[1.1] tracking-[-0.025em]"
            style={{ color: '#15191E' }}
          >
            Honest answers to real objections.
          </h2>
        </div>

        <div className="space-y-2">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                className="rounded-xl border overflow-hidden transition-all duration-200"
                style={{
                  borderColor: isOpen ? '#D0D2DD' : '#E6E6EC',
                  backgroundColor: '#ffffff',
                }}
              >
                <button
                  className="w-full flex items-center justify-between px-6 py-5 text-left"
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span
                    className="text-[14px] md:text-[15px] font-semibold pr-4 leading-snug"
                    style={{ color: '#15191E' }}
                  >
                    {faq.q}
                  </span>
                  <span
                    className="flex-shrink-0 w-6 h-6 rounded-full border flex items-center justify-center transition-all duration-200"
                    style={{
                      borderColor: isOpen ? '#15191E' : '#D0D2DD',
                      backgroundColor: isOpen ? '#15191E' : 'transparent',
                    }}
                  >
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 10 10"
                      fill="none"
                      className="transition-transform duration-200"
                      style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}
                    >
                      <path d="M5 1v8M1 5h8" stroke={isOpen ? '#ffffff' : '#15191E'} strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </span>
                </button>
                <div
                  className="overflow-hidden transition-all duration-300 ease-in-out"
                  style={{ maxHeight: isOpen ? '300px' : '0px', opacity: isOpen ? 1 : 0 }}
                >
                  <p
                    className="px-6 pb-5 text-[14px] leading-[1.7]"
                    style={{ color: '#60646C' }}
                  >
                    {faq.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
