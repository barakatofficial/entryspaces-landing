'use client';

const cards = [
  {
    title: 'Built for how you work',
    description:
      'From enrolment to graduation, Refyne adapts to your institution\'s workflow. Manage classes, track attendance, and communicate with parents — all from one dashboard.',
    link: { text: 'Explore the dashboard', href: '#features' },
    image: '/dashboard.png',
    imageAlt: 'Refyne Dashboard',
    layout: 'text-left' as const,
  },
  {
    title: 'Keep parents in the loop',
    description:
      'Give parents real-time visibility into their child\'s attendance, progress, and upcoming events through a dedicated parent portal.',
    link: { text: 'Learn about the parent portal', href: '#features' },
    image: '/attendance.png',
    imageAlt: 'Refyne Attendance Tracking',
    layout: 'text-right' as const,
  },
];

const FeatureCards = () => {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="max-w-[1250px] mx-auto px-5 flex flex-col gap-14 md:gap-20">
        {cards.map((card, index) => (
          <div
            key={index}
            className={`flex flex-col gap-10 md:gap-5 items-center ${
              card.layout === 'text-left'
                ? 'md:flex-row'
                : 'md:flex-row-reverse'
            }`}
          >
            {/* Text */}
            <div className="flex-1 flex flex-col justify-center max-w-[400px] mx-auto">
              <h3
                className="text-[1.25rem] sm:text-[1.5rem] md:text-[1.75rem] font-bold leading-[1.15] tracking-[-0.02em] mb-3"
                style={{ color: 'var(--color-purple-800)' }}
              >
                {card.title}
              </h3>
              <p
                className="text-[14px] md:text-[15px] leading-[1.6] mb-4"
                style={{ color: 'var(--internal-color-accent-foreground)' }}
              >
                {card.description}
              </p>
              <a
                href={card.link.href}
                className="inline-flex items-center gap-2 text-[14px] md:text-[15px] font-semibold transition-colors duration-200 group"
                style={{ color: 'var(--color-purple-800)' }}
              >
                {card.link.text}
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                >
                  <path
                    d="M3 8h10M9 4l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>

            {/* Image with prop */}
            <div className="flex-1 relative max-w-[80%] md:max-w-[44%]">
              {/* Prop image */}
              <div
                className="relative rounded-2xl overflow-hidden aspect-square"
              >
                <img
                  src="/prop.jpeg"
                  alt=""
                  className="w-full h-full object-cover rounded-2xl"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeatureCards;
