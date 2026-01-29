'use client';

const ContentSections = () => {
  const testimonials = [
    {
      quote: "Madarisuna has completely transformed how we manage our madrasah. What used to take hours now takes minutes. The parent portal has been a game-changer for engagement.",
      author: "Ahmed Rahman",
      role: "Principal, Sheffield Madrasah"
    },
    {
      quote: "Finally, a system built specifically for madrasahs. The support team understands our needs perfectly, and the attendance tracking has improved our operations significantly.",
      author: "Fatima Khan",
      role: "Administrator, Green Lane Institute"
    },
    {
      quote: "The analytics and reporting features give us insights we never had before. We can now make data-driven decisions that truly benefit our students and community.",
      author: "Yusuf Ali",
      role: "Director, Al-Furqan Academy"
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
              <span className="font-bold">Trusted by educators.</span> See what madrasahs are saying about Madarisuna.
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

        <div className="relative z-10 max-w-[1200px] mx-auto px-4 md:px-12 lg:px-16">
          {/* Section Header */}
          <div className="mb-16 px-4 md:px-0">
            <p className="text-[18px] md:text-[25px] leading-[1.6] max-w-[1000px]" style={{ color: 'var(--text-secondary)' }}>
              <span className="font-bold">Simple, transparent pricing.</span> One plan that includes everything you need.
            </p>
          </div>

          {/* Pricing Card */}
          <div className="w-full mx-auto rounded-lg p-8 md:p-10" style={{
            backgroundColor: 'var(--internal-color-secondary-background)',
            border: '1px solid var(--internal-color-subtle-stroke)'
          }}>
            <div className="text-center mb-8">
              <div className="mb-2">
                <span className="text-[48px] md:text-[56px] font-bold" style={{ color: 'var(--color-purple-600)' }}>£30</span>
                <span className="text-[18px] md:text-[20px] ml-2" style={{ color: 'var(--text-secondary)' }}>per month</span>
              </div>
              <p className="text-[14px] md:text-[15px]" style={{ color: 'var(--text-secondary)' }}>14-day free trial • No credit card required</p>
            </div>

            <ul className="space-y-3 md:space-y-4 mb-8">
              {['Unlimited students', 'Attendance tracking', 'Parent portal & notifications', 'Progress reports', 'Analytics & insights', 'Email & SMS support', 'Mobile app access', 'Data export'].map((feature, index) => (
                <li key={index} className="flex items-start text-[14px] md:text-[15px]" style={{ color: 'var(--text-primary)' }}>
                  <span className="mr-3 flex-shrink-0 mt-0.5" style={{ color: 'var(--color-purple-500)' }}>✓</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <a href="https://app.madarisuna.com" className="w-full py-3 text-[15px] md:text-[16px] font-medium rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95 text-center block" style={{ backgroundColor: 'var(--button-primary)', color: 'var(--bg-primary)' }}>
              Start free trial
            </a>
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
            Ready to transform your madrasah?
          </h2>
          <p className="text-[16px] md:text-[18px] lg:text-[20px] leading-[1.5] mb-10" style={{ color: 'var(--text-secondary)' }}>
            Join hundreds of madrasahs using Madarisuna to streamline operations and engage parents
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href="https://app.madarisuna.com/signup" className="w-full sm:w-auto px-6 py-3 text-[14px] md:text-[15px] font-medium rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95 text-center" style={{ backgroundColor: 'var(--button-primary)', color: 'var(--bg-primary)' }}>
              Start for free
            </a>
            <button className="w-full sm:w-auto px-6 py-3 text-[14px] md:text-[15px] font-medium rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-md active:scale-95" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', border: '1px solid var(--internal-color-subtle-stroke)' }}>
              Schedule a demo
            </button>
          </div>
          <p className="text-[13px] md:text-[14px] mt-8" style={{ color: 'var(--text-muted)' }}>
            No credit card required • Free forever plan available
          </p>
        </div>
      </section>
    </>
  );
};

export default ContentSections;
