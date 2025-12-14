'use client';

const ContentSections = () => {
  const features = [
    {
      title: 'Student Management',
      description: 'Comprehensive student profiles with attendance tracking, progress monitoring, and detailed academic records all in one place.',
      icon: '📚'
    },
    {
      title: 'Parent Portal',
      description: 'Keep parents engaged with real-time updates, instant notifications, and transparent communication channels.',
      icon: '👥'
    },
    {
      title: 'Smart Attendance',
      description: 'Automated attendance tracking with pattern recognition, alerts for absences, and detailed reporting.',
      icon: '✓'
    },
    {
      title: 'Analytics & Reports',
      description: 'Data-driven insights with customizable reports, trend analysis, and performance metrics at your fingertips.',
      icon: '📊'
    }
  ];

  const testimonials = [
    {
      quote: "Madarisuna has completely transformed how we manage our madrasah. What used to take hours now takes minutes.",
      author: "Ahmed Rahman",
      role: "Principal",
      organization: "Sheffield Madrasah"
    },
    {
      quote: "The parent portal has been a game-changer. Parents are more engaged and we've seen attendance improve significantly.",
      author: "Fatima Khan",
      role: "Administrator",
      organization: "Green Lane Institute"
    },
    {
      quote: "Finally, a system built specifically for madrasahs. The support team understands our needs perfectly.",
      author: "Yusuf Ali",
      role: "Director",
      organization: "Al-Furqan Academy"
    }
  ];

  return (
    <>
      {/* Features Section */}
      <section className="relative py-20 md:py-24" style={{ backgroundColor: 'var(--bg-primary)' }}>
        {/* Vertical border lines */}
        <div className="absolute inset-0 max-w-[1600px] mx-auto pointer-events-none">
          <div className="absolute left-6 md:left-12 lg:left-16 top-0 bottom-0 w-px hidden md:block" style={{
            backgroundColor: 'var(--internal-color-subtle-stroke)'
          }}></div>
          <div className="absolute right-6 md:right-12 lg:right-16 top-0 bottom-0 w-px hidden md:block" style={{
            backgroundColor: 'var(--internal-color-subtle-stroke)'
          }}></div>
        </div>

        <div className="max-w-[1280px] mx-auto px-6 md:px-12 lg:px-16">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-[36px] md:text-[44px] lg:text-[48px] font-bold leading-[1.1] tracking-[-0.02em] mb-4" style={{ color: 'var(--text-primary)' }}>
              Everything you need
            </h2>
            <p className="text-[18px] md:text-[20px] leading-[1.5] max-w-[700px] mx-auto" style={{ color: 'var(--text-secondary)' }}>
              Powerful features designed specifically for Islamic education management
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-[1000px] mx-auto">
            {features.map((feature, index) => (
              <div key={index} className="text-left">
                <div className="text-[32px] mb-4">{feature.icon}</div>
                <h3 className="text-[20px] md:text-[24px] font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
                  {feature.title}
                </h3>
                <p className="text-[16px] leading-[1.6]" style={{ color: 'var(--text-secondary)' }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="relative py-20 md:py-24" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        {/* Vertical border lines */}
        <div className="absolute inset-0 max-w-[1600px] mx-auto pointer-events-none">
          <div className="absolute left-6 md:left-12 lg:left-16 top-0 bottom-0 w-px hidden md:block" style={{
            backgroundColor: 'var(--internal-color-subtle-stroke)'
          }}></div>
          <div className="absolute right-6 md:right-12 lg:right-16 top-0 bottom-0 w-px hidden md:block" style={{
            backgroundColor: 'var(--internal-color-subtle-stroke)'
          }}></div>
        </div>
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 lg:px-16">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-[36px] md:text-[44px] lg:text-[48px] font-bold leading-[1.1] tracking-[-0.02em] mb-4" style={{ color: 'var(--text-primary)' }}>
              Trusted by educators
            </h2>
            <p className="text-[18px] md:text-[20px] leading-[1.5] max-w-[700px] mx-auto" style={{ color: 'var(--text-secondary)' }}>
              See what madrasahs are saying about Madarisuna
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-[1100px] mx-auto">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="p-8 rounded-2xl" style={{ backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border)' }}>
                <p className="text-[16px] leading-[1.6] mb-6 italic" style={{ color: 'var(--text-primary)' }}>
                  "{testimonial.quote}"
                </p>
                <div className="pt-4" style={{ borderTop: '1px solid var(--border)' }}>
                  <p className="text-[15px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {testimonial.author}
                  </p>
                  <p className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
                    {testimonial.role}, {testimonial.organization}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="relative py-20 md:py-24" style={{ backgroundColor: 'var(--bg-primary)' }}>
        {/* Vertical border lines */}
        <div className="absolute inset-0 max-w-[1600px] mx-auto pointer-events-none">
          <div className="absolute left-6 md:left-12 lg:left-16 top-0 bottom-0 w-px hidden md:block" style={{
            backgroundColor: 'var(--internal-color-subtle-stroke)'
          }}></div>
          <div className="absolute right-6 md:right-12 lg:right-16 top-0 bottom-0 w-px hidden md:block" style={{
            backgroundColor: 'var(--internal-color-subtle-stroke)'
          }}></div>
        </div>
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 lg:px-16">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-[36px] md:text-[44px] lg:text-[48px] font-bold leading-[1.1] tracking-[-0.02em] mb-4" style={{ color: 'var(--text-primary)' }}>
              Simple, transparent pricing
            </h2>
            <p className="text-[18px] md:text-[20px] leading-[1.5] max-w-[700px] mx-auto" style={{ color: 'var(--text-secondary)' }}>
              One plan that includes everything you need
            </p>
          </div>

          {/* Pricing Card */}
          <div className="max-w-[600px] mx-auto rounded-2xl p-10" style={{ backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border)' }}>
            <div className="text-center mb-8">
              <div className="mb-2">
                <span className="text-[56px] md:text-[64px] font-bold" style={{ color: 'var(--text-primary)' }}>£30</span>
                <span className="text-[20px] ml-2" style={{ color: 'var(--text-secondary)' }}>per month</span>
              </div>
              <p className="text-[16px]" style={{ color: 'var(--text-secondary)' }}>14-day free trial • No credit card required</p>
            </div>

            <ul className="space-y-4 mb-8">
              {['Unlimited students', 'Attendance tracking', 'Parent portal & notifications', 'Progress reports', 'Analytics & insights', 'Email & SMS support', 'Mobile app access', 'Data export'].map((feature, index) => (
                <li key={index} className="flex items-start text-[15px]" style={{ color: 'var(--text-primary)' }}>
                  <span className="mr-3 flex-shrink-0 mt-0.5" style={{ color: 'var(--text-primary)' }}>✓</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <button className="w-full py-3 text-[16px] font-medium rounded-lg transition-all duration-200" style={{ backgroundColor: 'var(--button-primary)', color: 'var(--bg-primary)' }}>
              Start free trial
            </button>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative py-20 md:py-32" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        {/* Vertical border lines */}
        <div className="absolute inset-0 max-w-[1600px] mx-auto pointer-events-none">
          <div className="absolute left-6 md:left-12 lg:left-16 top-0 bottom-0 w-px hidden md:block" style={{
            backgroundColor: 'var(--internal-color-subtle-stroke)'
          }}></div>
          <div className="absolute right-6 md:right-12 lg:right-16 top-0 bottom-0 w-px hidden md:block" style={{
            backgroundColor: 'var(--internal-color-subtle-stroke)'
          }}></div>
        </div>
        <div className="max-w-[800px] mx-auto px-6 md:px-12 lg:px-16 text-center">
          <h2 className="text-[40px] md:text-[52px] lg:text-[56px] font-bold leading-[1.1] tracking-[-0.02em] mb-6" style={{ color: 'var(--text-primary)' }}>
            Ready to transform your madrasah?
          </h2>
          <p className="text-[18px] md:text-[20px] leading-[1.5] mb-10" style={{ color: 'var(--text-secondary)' }}>
            Join hundreds of madrasahs using Madarisuna to streamline operations and engage parents
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button className="w-full sm:w-auto px-6 py-3 text-[15px] font-medium rounded-lg transition-all duration-200" style={{ backgroundColor: 'var(--button-primary)', color: 'var(--bg-primary)' }}>
              Start for free
            </button>
            <button className="w-full sm:w-auto px-6 py-3 text-[15px] font-medium rounded-lg transition-all duration-200" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', border: '1px solid var(--border)' }}>
              Schedule a demo
            </button>
          </div>
          <p className="text-[14px] mt-8" style={{ color: 'var(--text-muted)' }}>
            No credit card required • Free forever plan available
          </p>
        </div>
      </section>
    </>
  );
};

export default ContentSections;
