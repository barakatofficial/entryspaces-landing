'use client';

const CheckIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <circle cx="9" cy="9" r="9" fill="var(--color-purple-100)" />
    <path d="M12.5 6.5L7.5 11.5L5.5 9.5" stroke="var(--color-purple-600)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const features = [
  'Unlimited students',
  'Unlimited teachers',
  'Unlimited classes',
  'Attendance tracking',
  'Parent portal & notifications',
  'Advanced analytics & reports',
  'Class scheduling',
  'Priority support',
];

const Pricing = () => {
  return (
    <section id="pricing" className="relative py-20 md:py-28 overflow-hidden" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="max-w-[1250px] mx-auto px-5">
        {/* Header */}
        <div className="max-w-[600px] mb-12 md:mb-16">
          <h2
            className="text-[1.75rem] sm:text-[2.25rem] md:text-[2.75rem] font-bold leading-[1.1] tracking-[-0.02em] mb-4"
            style={{ color: 'var(--color-purple-800)' }}
          >
            Simple, transparent pricing.
          </h2>
          <p
            className="text-[15px] md:text-[17px] leading-[1.6]"
            style={{ color: 'var(--internal-color-accent-foreground)' }}
          >
            One plan for your tuition centre. Everything included. No hidden fees, no contracts.
          </p>
        </div>

        {/* Single Pricing Card */}
        <div
          className="rounded-2xl border p-6 sm:p-8 md:p-10 lg:p-12"
          style={{
            backgroundColor: '#ffffff',
            borderColor: '#e8e5ea',
            boxShadow: '0 4px 24px rgba(82, 47, 128, 0.08)',
          }}
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 lg:gap-16">
            {/* Left: Price + CTA */}
            <div className="flex-shrink-0">
              <span
                className="inline-flex items-center px-3 py-1 rounded-full text-[12px] font-semibold mb-5"
                style={{ backgroundColor: 'var(--color-purple-100)', color: 'var(--color-purple-600)' }}
              >
                All-in-one plan
              </span>

              <div className="mb-2">
                <span
                  className="text-[2.75rem] sm:text-[3.5rem] md:text-[4rem] font-bold tracking-[-0.03em] leading-none"
                  style={{ color: 'var(--color-purple-800)' }}
                >
                  £35
                </span>
                <span
                  className="text-[17px] ml-1.5"
                  style={{ color: 'var(--internal-color-caption-foreground)' }}
                >
                  /month
                </span>
              </div>

              <p
                className="text-[14px] md:text-[15px] leading-[1.6] mb-6 max-w-[320px]"
                style={{ color: 'var(--internal-color-accent-foreground)' }}
              >
                Everything your tuition centre needs to manage, track, and engage — all included.
              </p>

              <a
                href="https://app.refyne.so/signup"
                className="flip-btn inline-flex items-center justify-center px-8 py-3 text-[14px] font-semibold rounded-xl transition-shadow duration-300 hover:shadow-lg active:scale-[0.97]"
                style={{ backgroundColor: 'var(--color-purple-600)', color: 'white' }}
              >
                <span className="flip-btn-inner">
                  <span className="flip-btn-text">Get Started</span>
                  <span className="flip-btn-text">Get Started</span>
                </span>
              </a>
            </div>

            {/* Vertical Divider (desktop) / Horizontal Divider (mobile) */}
            <div className="h-px lg:h-auto lg:w-px lg:self-stretch" style={{ backgroundColor: '#e8e5ea' }} />

            {/* Right: Features Grid */}
            <div className="flex-1">
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                {features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <span className="flex-shrink-0">
                      <CheckIcon />
                    </span>
                    <span
                      className="text-[14px] md:text-[15px] leading-[1.5]"
                      style={{ color: 'var(--internal-color-accent-foreground)' }}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
