'use client';

const ContentSections = () => {
  const testimonials = [
    {
      quote: "Refyne has completely transformed how we manage our learning center. What used to take hours now takes minutes. The parent portal has been a game-changer for engagement.",
      author: "James Mitchell",
      role: "Director, Bright Futures Academy"
    },
    {
      quote: "Finally, a system built specifically for education providers. The support team understands our needs perfectly, and the attendance tracking has improved our operations significantly.",
      author: "Sarah Chen",
      role: "Administrator, Excel Tuition Center"
    },
    {
      quote: "The analytics and reporting features give us insights we never had before. We can now make data-driven decisions that truly benefit our students and community.",
      author: "David Okonkwo",
      role: "Head of Operations, Pinnacle Learning"
    }
  ];

  return (
    <>
      {/* Testimonials Section */}
      <section className="relative py-20 md:py-24 border-b" style={{
        backgroundColor: 'var(--bg-primary)',
        borderColor: 'var(--internal-color-subtle-stroke)'
      }}>
        {/* Vertical border lines */}
        <div className="absolute inset-0 max-w-[1600px] mx-auto pointer-events-none">
          <div className="absolute left-4 md:left-12 lg:left-16 top-0 bottom-0 w-px" style={{
            backgroundColor: 'var(--internal-color-subtle-stroke)'
          }}></div>
          <div className="absolute right-4 md:right-12 lg:right-16 top-0 bottom-0 w-px" style={{
            backgroundColor: 'var(--internal-color-subtle-stroke)'
          }}></div>
        </div>

        {/* Grey background - contained within vertical lines */}
        <div className="absolute inset-0 max-w-[1600px] mx-auto">
          <div
            className="absolute top-0 bottom-0 left-4 md:left-12 lg:left-16 right-4 md:right-12 lg:right-16"
            style={{
              backgroundColor: 'var(--bg-secondary)'
            }}
          />
        </div>

        <div className="relative z-10 max-w-[1200px] mx-auto px-4 md:px-12 lg:px-16">
          {/* Section Header */}
          <div className="mb-16 px-4 md:px-0">
            <p className="text-[18px] md:text-[25px] leading-[1.6] max-w-[1000px]" style={{ color: 'var(--text-secondary)' }}>
              <span className="font-bold">Trusted by educators.</span> See what learning centers are saying about Refyne.
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="p-8 rounded-lg opacity-0 animate-fadeInUp"
                style={{
                  backgroundColor: 'var(--bg-primary)',
                  border: '1px solid var(--internal-color-subtle-stroke)',
                  animationDelay: `${index * 100}ms`,
                  animationFillMode: 'forwards'
                }}
              >
                <p className="text-[15px] md:text-[16px] leading-[1.6] mb-6" style={{ color: 'var(--text-secondary)' }}>
                  "{testimonial.quote}"
                </p>
                <div className="pt-4" style={{ borderTop: '1px solid var(--internal-color-subtle-stroke)' }}>
                  <p className="text-[14px] font-medium" style={{ color: 'var(--text-primary)' }}>
                    {testimonial.author}
                  </p>
                  <p className="text-[13px] mt-1" style={{ color: 'var(--text-secondary)' }}>
                    {testimonial.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative py-20 md:py-24 border-b" style={{
        backgroundColor: 'var(--bg-primary)',
        borderColor: 'var(--internal-color-subtle-stroke)'
      }}>
        {/* Vertical border lines */}
        <div className="absolute inset-0 max-w-[1600px] mx-auto pointer-events-none">
          <div className="absolute left-4 md:left-12 lg:left-16 top-0 bottom-0 w-px" style={{
            backgroundColor: 'var(--internal-color-subtle-stroke)'
          }}></div>
          <div className="absolute right-4 md:right-12 lg:right-16 top-0 bottom-0 w-px" style={{
            backgroundColor: 'var(--internal-color-subtle-stroke)'
          }}></div>
        </div>

        <div className="relative z-10 max-w-[1200px] mx-auto px-4 md:px-12 lg:px-16">
          {/* Section Header */}
          <div className="mb-16 px-4 md:px-0">
            <p className="text-[18px] md:text-[25px] leading-[1.6] max-w-[1000px]" style={{ color: 'var(--text-secondary)' }}>
              <span className="font-bold">Simple, transparent pricing.</span> One plan that includes everything you need to run your institution.
            </p>
          </div>

          {/* Pricing Card */}
          <div className="max-w-[600px] mx-auto rounded-2xl p-8 md:p-12 relative overflow-hidden" style={{
            backgroundColor: 'var(--color-purple-800)',
            border: '1px solid var(--color-purple-600)'
          }}>
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 opacity-10" style={{
              background: 'radial-gradient(circle, var(--color-purple-400) 0%, transparent 70%)'
            }}></div>

            {/* Badge */}
            <div className="inline-block px-3 py-1 rounded-full text-[12px] font-medium mb-6" style={{
              backgroundColor: 'var(--color-purple-600)',
              color: 'var(--color-white-100)'
            }}>
              Enterprise Plan
            </div>

            {/* Price */}
            <div className="mb-6">
              <div className="flex items-baseline gap-2">
                <span className="text-[56px] md:text-[72px] font-bold leading-none" style={{ color: 'var(--color-white-100)' }}>£35</span>
                <span className="text-[18px] md:text-[20px]" style={{ color: 'var(--color-purple-300)' }}>/month</span>
              </div>
              <p className="text-[14px] md:text-[15px] mt-2" style={{ color: 'var(--color-purple-300)' }}>
                per institution • billed monthly or annually
              </p>
            </div>

            {/* Divider */}
            <div className="w-full h-px mb-8" style={{ backgroundColor: 'var(--color-purple-600)' }}></div>

            {/* Features */}
            <ul className="space-y-4 mb-8">
              {[
                { feature: 'Unlimited students & educators', highlight: true },
                { feature: 'Attendance tracking & reports', highlight: false },
                { feature: 'Parent portal with notifications', highlight: false },
                { feature: 'Progress tracking & analytics', highlight: false },
                { feature: 'Class & subject management', highlight: false },
                { feature: 'Email & SMS communication', highlight: false },
                { feature: 'Mobile app access', highlight: false },
                { feature: 'Priority support', highlight: true },
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-3 text-[14px] md:text-[15px]" style={{ color: 'var(--color-white-100)' }}>
                  <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center" style={{
                    backgroundColor: item.highlight ? 'var(--color-purple-500)' : 'var(--color-purple-600)'
                  }}>
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M2.5 6L5 8.5L9.5 3.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                  <span>{item.feature}</span>
                </li>
              ))}
            </ul>

            {/* CTA Button */}
            <a
              href="https://app.refyne.so/signup"
              className="w-full py-4 text-[15px] md:text-[16px] font-semibold rounded-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98] text-center block"
              style={{ backgroundColor: 'var(--color-white-100)', color: 'var(--color-purple-700)' }}
            >
              Get Started
            </a>

            {/* Trust text */}
            <p className="text-center text-[13px] mt-4" style={{ color: 'var(--color-purple-300)' }}>
              Dedicated onboarding • Priority support included
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative py-20 md:py-32" style={{ backgroundColor: 'var(--bg-primary)' }}>
        {/* Vertical border lines */}
        <div className="absolute inset-0 max-w-[1600px] mx-auto pointer-events-none z-20">
          <div className="absolute left-4 md:left-12 lg:left-16 top-0 bottom-0 w-px" style={{
            backgroundColor: 'var(--internal-color-subtle-stroke)'
          }}></div>
          <div className="absolute right-4 md:right-12 lg:right-16 top-0 bottom-0 w-px" style={{
            backgroundColor: 'var(--internal-color-subtle-stroke)'
          }}></div>
        </div>

        {/* Grey background - contained within vertical lines */}
        <div className="absolute inset-0 max-w-[1600px] mx-auto">
          <div
            className="absolute top-0 bottom-0 left-4 md:left-12 lg:left-16 right-4 md:right-12 lg:right-16"
            style={{
              backgroundColor: 'var(--bg-secondary)'
            }}
          />
        </div>

        <div className="relative z-10 max-w-[800px] mx-auto px-4 md:px-12 lg:px-16 text-center">
          <h2 className="text-[32px] md:text-[44px] lg:text-[52px] font-bold leading-[1.1] tracking-[-0.02em] mb-6" style={{ color: 'var(--text-primary)' }}>
            Ready to refyne your operations?
          </h2>
          <p className="text-[16px] md:text-[18px] lg:text-[20px] leading-[1.5] mb-10" style={{ color: 'var(--text-secondary)' }}>
            Join hundreds of education providers using Refyne to streamline operations and engage their community
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href="https://app.refyne.so/signup" className="w-full sm:w-auto px-8 py-3.5 text-[14px] md:text-[15px] font-medium rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95 text-center" style={{ backgroundColor: 'var(--button-primary)', color: 'var(--bg-primary)' }}>
              Get Started
            </a>
            <a href="mailto:hello@refyne.so" className="w-full sm:w-auto px-8 py-3.5 text-[14px] md:text-[15px] font-medium rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-md active:scale-95 text-center" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', border: '1px solid var(--internal-color-subtle-stroke)' }}>
              Contact Sales
            </a>
          </div>
          <p className="text-[13px] md:text-[14px] mt-8" style={{ color: 'var(--text-muted)' }}>
            Dedicated onboarding included • Custom solutions available
          </p>
        </div>
      </section>
    </>
  );
};

export default ContentSections;
