'use client';

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="flex-shrink-0 mt-0.5">
    <circle cx="8" cy="8" r="8" fill="#F0FDF4" />
    <path d="M11 6L6.5 10.5L5 9" stroke="#16A34A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const plans = [
  {
    name: 'Solo',
    price: '£15',
    period: '/month',
    tagline: 'For independent tutors running their own practice.',
    badge: null,
    features: [
      'Up to 30 active students',
      '1 user account (you)',
      'Student profiles & enrolment',
      'Class scheduling & timetables',
      'Attendance tracking',
      'Invoice generation & payment tracking',
      'Parent portal — attendance & payment history',
      'Announcement broadcasts',
    ],
    cta: 'Start with Solo',
    ctaHref: 'https://app.tuitionspace.co/signup?plan=solo',
    highlight: false,
  },
  {
    name: 'Centre',
    price: '£49',
    period: '/month',
    tagline: 'For tuition centres with staff and multiple classes.',
    badge: 'For tuition centres',
    features: [
      'Unlimited active students',
      'Unlimited teacher accounts',
      'Everything in Solo',
      'Analytics & performance dashboard',
      'Revenue forecasting',
      'Student retention signals',
      'Direct messaging — staff & parents',
      'Meeting scheduling',
      'Enrolment trend tracking',
      'Priority support',
    ],
    cta: 'Start with Centre',
    ctaHref: 'https://app.tuitionspace.co/signup?plan=centre',
    highlight: true,
  },
];

const Pricing = () => {
  return (
    <section id="pricing" className="relative py-20 md:py-28" style={{ backgroundColor: '#ffffff' }}>
      <div className="max-w-[1000px] mx-auto px-5">

        {/* Header */}
        <div className="max-w-[520px] mb-12 md:mb-16">
          <p className="text-[12px] font-semibold uppercase tracking-widest mb-4" style={{ color: '#FF5900' }}>
            Pricing
          </p>
          <h2
            className="text-[1.9rem] sm:text-[2.5rem] md:text-[2.75rem] font-bold leading-[1.1] tracking-[-0.025em] mb-4"
            style={{ color: '#15191E' }}
          >
            Two plans. No hidden fees. No contracts.
          </h2>
          <p className="text-[15px] md:text-[16px] leading-[1.65]" style={{ color: '#60646C' }}>
            Both plans include a free trial. No credit card required to start.
          </p>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 items-start">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className="rounded-2xl border p-7 md:p-8"
              style={{
                backgroundColor: plan.highlight ? '#15191E' : '#ffffff',
                borderColor: plan.highlight ? '#15191E' : '#E6E6EC',
                boxShadow: plan.highlight ? '0 8px 40px rgba(0,0,0,0.18)' : '0 1px 6px rgba(0,0,0,0.04)',
              }}
            >
              {/* Badge */}
              {plan.badge && (
                <div className="mb-4">
                  <span
                    className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-semibold"
                    style={{ backgroundColor: 'rgba(255,89,0,0.15)', color: '#FF5900' }}
                  >
                    {plan.badge}
                  </span>
                </div>
              )}
              {!plan.badge && <div className="mb-4 h-7" />}

              {/* Plan name */}
              <p
                className="text-[13px] font-semibold uppercase tracking-widest mb-3"
                style={{ color: plan.highlight ? 'rgba(255,255,255,0.4)' : '#8B8D98' }}
              >
                {plan.name}
              </p>

              {/* Price */}
              <div className="flex items-end gap-1 mb-2">
                <span
                  className="text-[3.25rem] font-bold leading-none tracking-[-0.03em]"
                  style={{ color: plan.highlight ? '#ffffff' : '#15191E' }}
                >
                  {plan.price}
                </span>
                <span
                  className="text-[15px] mb-2"
                  style={{ color: plan.highlight ? 'rgba(255,255,255,0.4)' : '#8B8D98' }}
                >
                  {plan.period}
                </span>
              </div>

              <p
                className="text-[13px] leading-[1.6] mb-7"
                style={{ color: plan.highlight ? 'rgba(255,255,255,0.55)' : '#60646C' }}
              >
                {plan.tagline}
              </p>

              {/* CTA */}
              <a
                href={plan.ctaHref}
                className="block w-full text-center py-3 text-[14px] font-semibold rounded-xl transition-opacity duration-150 hover:opacity-90 active:scale-[0.98] mb-7"
                style={{
                  backgroundColor: plan.highlight ? '#FF5900' : '#15191E',
                  color: '#ffffff',
                }}
              >
                {plan.cta}
              </a>

              {/* Divider */}
              <div
                className="h-px mb-6"
                style={{ backgroundColor: plan.highlight ? 'rgba(255,255,255,0.1)' : '#E6E6EC' }}
              />

              {/* Features */}
              <ul className="space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <CheckIcon />
                    <span
                      className="text-[13px] leading-[1.5]"
                      style={{ color: plan.highlight ? 'rgba(255,255,255,0.7)' : '#60646C' }}
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p className="mt-8 text-[13px] text-center" style={{ color: '#8B8D98' }}>
          Both plans include all platform updates. Mobile apps (iOS &amp; Android) will be included at no extra cost when they launch.
        </p>
      </div>
    </section>
  );
};

export default Pricing;
