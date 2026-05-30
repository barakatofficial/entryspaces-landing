'use client';

const MobileApps = () => {
  return (
    <section className="relative py-20 md:py-24 overflow-hidden" style={{ backgroundColor: '#F9F9FB' }}>
      <div className="max-w-[1000px] mx-auto px-5">
        <div
          className="rounded-2xl border p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-16"
          style={{ backgroundColor: '#ffffff', borderColor: '#E6E6EC' }}
        >
          {/* Icon */}
          <div
            className="flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center"
            style={{ backgroundColor: '#F3F3F7' }}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#15191E" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <rect x="5" y="2" width="14" height="20" rx="2" />
              <line x1="12" y1="18" x2="12.01" y2="18" />
            </svg>
          </div>

          {/* Text */}
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <h3 className="text-[1.25rem] sm:text-[1.5rem] font-bold tracking-[-0.02em]" style={{ color: '#15191E' }}>
                Native iOS and Android apps — in development.
              </h3>
              <span
                className="flex-shrink-0 text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-md"
                style={{ backgroundColor: '#FFF0E9', color: '#FF5900' }}
              >
                Coming soon
              </span>
            </div>
            <p className="text-[14px] md:text-[15px] leading-[1.65]" style={{ color: '#60646C' }}>
              The web platform is fully functional now. Native mobile apps are in development and will be released as an extension of the same system — not a separate product.
              When they launch, they&apos;ll be included in your plan at no extra cost.
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-5">
              <div
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border text-[13px] font-medium"
                style={{ backgroundColor: '#F9F9FB', borderColor: '#E6E6EC', color: '#8B8D98' }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                App Store
              </div>
              <div
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border text-[13px] font-medium"
                style={{ backgroundColor: '#F9F9FB', borderColor: '#E6E6EC', color: '#8B8D98' }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3.18 23.76c.3.17.64.22.98.14l11.65-6.73-2.47-2.47-10.16 9.06zM20.83 10.48l-2.77-1.6-2.77 2.77 2.77 2.77 2.8-1.62c.8-.46.8-1.86-.03-2.32zM2.14.25C1.83.46 1.62.8 1.62 1.24V22.8c0 .44.2.78.52 1l11.17-11.77L2.14.25zM14.81 12.03l-11.65-6.72-.98-.56L13.84 15.7l.97-.97.97-.97-1.4-1.4.43-.33z" />
                </svg>
                Google Play
              </div>
              <p className="text-[12px]" style={{ color: '#8B8D98' }}>Available when apps launch</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MobileApps;
