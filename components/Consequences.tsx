'use client';

const Consequences = () => {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden" style={{ backgroundColor: '#ffffff' }}>
      <div className="max-w-[1100px] mx-auto px-5">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left — UI cards */}
          <div className="relative order-2 lg:order-1">

            {/* Stat card */}
            <div
              className="bg-white rounded-xl p-5 border shadow-sm max-w-[320px]"
              style={{ borderColor: '#E6E6EC' }}
            >
              <div className="flex items-center justify-between mb-1">
                <p className="text-[13px] font-semibold" style={{ color: '#15191E' }}>Student Retention</p>
                <span className="text-[11px] px-2 py-0.5 rounded-md font-semibold" style={{ backgroundColor: '#FEE2E2', color: '#DC2626' }}>
                  ↓ 23%
                </span>
              </div>
              <p className="text-[11px] mb-4" style={{ color: '#8B8D98' }}>Declining over the last 30 days</p>
              <div className="flex gap-5 mb-4">
                <div>
                  <p className="text-[22px] font-bold leading-none" style={{ color: '#DC2626' }}>67%</p>
                  <p className="text-[10px] mt-1" style={{ color: '#8B8D98' }}>This month</p>
                </div>
                <div className="w-px" style={{ backgroundColor: '#E6E6EC' }} />
                <div>
                  <p className="text-[22px] font-bold leading-none" style={{ color: '#15191E' }}>87%</p>
                  <p className="text-[10px] mt-1" style={{ color: '#8B8D98' }}>Last month</p>
                </div>
              </div>
              <svg viewBox="0 0 280 60" className="w-full h-auto" fill="none">
                <path d="M0 8 Q35 10 70 18 T140 32 T210 46 T280 56" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" />
                <path d="M0 8 Q35 10 70 18 T140 32 T210 46 T280 56 V60 H0 Z" fill="#DC2626" fillOpacity="0.07" />
              </svg>
            </div>

            {/* Email card — overlapping */}
            <div
              className="bg-white rounded-xl p-5 border shadow-lg max-w-[380px] mt-[-20px] ml-10 md:ml-20"
              style={{ borderColor: '#E6E6EC', position: 'relative', zIndex: 2 }}
            >
              <p className="text-[13px] font-semibold mb-3 leading-snug" style={{ color: '#15191E' }}>
                Withdrawing my child — lack of updates
              </p>
              <div className="flex items-center gap-2.5 mb-3">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-semibold flex-shrink-0"
                  style={{ backgroundColor: '#F3F3F7', color: '#60646C' }}
                >
                  FA
                </div>
                <div>
                  <p className="text-[12px] font-medium leading-none" style={{ color: '#15191E' }}>Fatima Ahmed</p>
                  <p className="text-[11px] mt-0.5" style={{ color: '#8B8D98' }}>fatima.ahmed@email.com</p>
                </div>
              </div>
              <p className="text-[12px] leading-[1.6]" style={{ color: '#60646C' }}>
                I have been trying to get updates on my son&apos;s attendance for weeks. No one responds.
                We won&apos;t be continuing after this term.
              </p>
              <div className="mt-3 pt-3 text-[11px] font-medium" style={{ color: '#DC2626', borderTop: '1px solid #E6E6EC' }}>
                1 family withdrawn · £90/month lost
              </div>
            </div>

            {/* Withdrawn badge */}
            <div
              className="absolute hidden md:flex items-center gap-2 bg-white rounded-lg px-3 py-2 border shadow-md"
              style={{ borderColor: '#E6E6EC', bottom: '-10px', right: '10px' }}
            >
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#DC2626' }} />
              <p className="text-[12px] font-medium" style={{ color: '#15191E' }}>3 families withdrawn this term</p>
            </div>
          </div>

          {/* Right — copy */}
          <div className="order-1 lg:order-2">
            <p
              className="text-[12px] font-semibold uppercase tracking-widest mb-4"
              style={{ color: '#FF5900' }}
            >
              The consequence
            </p>
            <h2
              className="text-[1.9rem] sm:text-[2.5rem] md:text-[3rem] font-bold leading-[1.1] tracking-[-0.025em] mb-6"
              style={{ color: '#15191E' }}
            >
              Disorganised operations cost you families.
            </h2>
            <div className="space-y-4 text-[15px] leading-[1.65]" style={{ color: '#60646C' }}>
              <p>
                Every missed attendance register is a parent who loses confidence. Every payment reminder that sits in your outbox is a family that starts looking elsewhere.
              </p>
              <p>
                It&apos;s rarely one big thing. It&apos;s a pattern of small operational failures — delayed updates, unanswered messages, reports that never arrive — that adds up to a withdrawal email.
              </p>
              <p>
                When parents have visibility, they stop worrying. When they stop worrying, they stay.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Consequences;
