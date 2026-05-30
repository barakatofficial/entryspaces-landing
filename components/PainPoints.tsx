'use client';

const adminTasks = [
  {
    task: 'Chasing teachers for attendance registers',
    note: 'Manually updated after every class',
  },
  {
    task: 'Sending payment reminders to parents who owe',
    note: 'Then following up when they don\'t respond',
  },
  {
    task: 'Answering parent questions about attendance',
    note: 'Questions they could answer themselves with a login',
  },
  {
    task: 'Updating student records after every session',
    note: 'Across spreadsheets, WhatsApp threads, paper files',
  },
];

const PainPoints = () => {
  return (
    <section className="relative py-20 md:py-28" style={{ backgroundColor: '#F9F9FB' }}>
      <div className="max-w-[1100px] mx-auto px-5">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* Left — problem statement */}
          <div>
            <p
              className="text-[12px] font-semibold uppercase tracking-widest mb-4"
              style={{ color: '#FF5900' }}
            >
              The real cost of manual admin
            </p>
            <h2
              className="text-[1.9rem] sm:text-[2.5rem] md:text-[3rem] font-bold leading-[1.1] tracking-[-0.025em] mb-6"
              style={{ color: '#15191E' }}
            >
              Your admin person spends roughly 3 hours a day on work the platform should be doing.
            </h2>
            <p className="text-[15px] md:text-[16px] leading-[1.65]" style={{ color: '#60646C' }}>
              Most tuition centres run on the same stack: spreadsheets, WhatsApp groups, paper registers, and manual chasing.
              It works — until someone is off sick, a parent asks a question you can&apos;t answer immediately, or you try to scale past 50 students.
            </p>
          </div>

          {/* Right — specific task breakdown */}
          <div>
            <div className="space-y-3">
              {adminTasks.map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 rounded-xl p-5 border"
                  style={{ backgroundColor: '#ffffff', borderColor: '#E6E6EC' }}
                >
                  <div
                    className="mt-0.5 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: '#FFF0E9' }}
                  >
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M6 1v5M6 8.5v.5" stroke="#FF5900" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[14px] font-semibold leading-snug" style={{ color: '#15191E' }}>
                      {item.task}
                    </p>
                    <p className="text-[13px] mt-0.5 leading-snug" style={{ color: '#8B8D98' }}>
                      {item.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Resolution */}
            <div
              className="mt-6 rounded-xl p-5 border"
              style={{
                backgroundColor: '#15191E',
                borderColor: '#15191E',
              }}
            >
              <p className="text-[14px] font-semibold mb-1" style={{ color: '#FF5900' }}>
                TuitionSpace moves all of that to the people who should own it.
              </p>
              <p className="text-[13px] leading-[1.6]" style={{ color: 'rgba(255,255,255,0.6)' }}>
                Teachers mark their own attendance. Parents see their own payment status.
                You see everything in real time. Your admin person can focus on work that actually requires them.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default PainPoints;
