'use client';

const PainPoints = () => {
  return (
    <section className="relative pt-12 md:pt-18 pb-16 md:pb-24 overflow-hidden" style={{ backgroundColor: 'var(--bg-primary)' }}>

      {/* Vertical grid lines */}
      <div className="absolute inset-0 max-w-[1250px] mx-auto pointer-events-none" style={{ zIndex: 1 }}>
        <div className="absolute left-5 top-0 bottom-0 w-px" style={{ backgroundColor: 'var(--internal-color-default-stroke)' }} />
        <div className="absolute right-5 top-0 bottom-0 w-px" style={{ backgroundColor: 'var(--internal-color-default-stroke)' }} />
      </div>

      {/* Center content */}
      <div className="relative z-10 max-w-[1250px] mx-auto px-5">

        {/* Floating cards - stacked on each side, vertically centered with title/desc */}
        {/* Left stack */}
        <div
          className="absolute hidden lg:block pointer-events-none select-none"
          style={{ top: '42%', left: '60px', transform: 'translateY(-50%)', zIndex: 0 }}
        >
          {/* Back card */}
          <div
            className="absolute bg-white rounded-lg px-4 py-3 shadow-md border"
            style={{ borderColor: 'var(--border-subtle)', maxWidth: '200px', transform: 'rotate(-6deg) translateY(-18px)', zIndex: 1 }}
          >
            <span className="text-[11px] font-semibold uppercase tracking-wide block mb-0.5" style={{ color: 'var(--color-purple-600)' }}>To-Do</span>
            <p className="text-[12.5px] leading-[1.4]" style={{ color: 'var(--text-primary)' }}>Chase parent payments for term 2</p>
          </div>
          {/* Front card */}
          <div
            className="relative bg-white rounded-lg px-4 py-3 shadow-lg border"
            style={{ borderColor: 'var(--border-subtle)', maxWidth: '200px', transform: 'rotate(-2deg) translateY(35px) translateX(10px)', zIndex: 2 }}
          >
            <span className="text-[11px] font-semibold uppercase tracking-wide block mb-0.5" style={{ color: '#e53e3e' }}>Urgent</span>
            <p className="text-[12.5px] leading-[1.4]" style={{ color: 'var(--text-primary)' }}>Update attendance registers manually</p>
          </div>
        </div>

        {/* Right stack */}
        <div
          className="absolute hidden lg:block pointer-events-none select-none"
          style={{ top: '42%', right: '60px', transform: 'translateY(-50%)', zIndex: 0 }}
        >
          {/* Back card */}
          <div
            className="absolute bg-white rounded-lg px-4 py-3 shadow-md border"
            style={{ borderColor: 'var(--border-subtle)', maxWidth: '200px', transform: 'rotate(6deg) translateY(-18px)', zIndex: 1 }}
          >
            <span className="text-[11px] font-semibold uppercase tracking-wide block mb-0.5" style={{ color: '#d69e2e' }}>Alert</span>
            <p className="text-[12.5px] leading-[1.4]" style={{ color: 'var(--text-primary)' }}>15 parents haven&apos;t received reports</p>
          </div>
          {/* Front card */}
          <div
            className="relative bg-white rounded-lg px-4 py-3 shadow-lg border"
            style={{ borderColor: 'var(--border-subtle)', maxWidth: '200px', transform: 'rotate(2deg) translateY(35px) translateX(-10px)', zIndex: 2 }}
          >
            <span className="text-[11px] font-semibold uppercase tracking-wide block mb-0.5" style={{ color: '#e53e3e' }}>Notice</span>
            <p className="text-[12.5px] leading-[1.4]" style={{ color: 'var(--text-primary)' }}>Class schedule conflict for Room 3</p>
          </div>
        </div>

        {/* Title + description */}
        <div className="relative z-10 text-center max-w-[700px] mx-auto mb-14 md:mb-18">
          <h2
            className="text-[2rem] sm:text-[3.25rem] md:text-[4.25rem] font-bold leading-[1.08] tracking-[-0.03em] mb-5"
            style={{ color: 'var(--color-purple-800)' }}
          >
            Running a tuition centre<br />shouldn&apos;t feel this hard.
          </h2>
          <p
            className="text-[15px] md:text-[17px] leading-[1.6] max-w-[520px] mx-auto"
            style={{ color: 'var(--internal-color-accent-foreground)' }}
          >
            Paper registers. WhatsApp groups. Scattered spreadsheets. Most tuition centres spend more time on admin than on what matters — teaching students.
          </p>
        </div>

        {/* Workflow diagram */}
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-0">
          {/* Step 1 */}
          <div
            className="rounded-xl px-6 py-5 border max-w-[300px] w-full"
            style={{
              backgroundColor: 'var(--color-purple-100)',
              borderColor: 'var(--color-purple-200)',
            }}
          >
            <span className="text-[11px] font-semibold uppercase tracking-wide block mb-1.5" style={{ color: 'var(--color-purple-600)' }}>
              Problem
            </span>
            <p className="text-[14px] md:text-[15px] font-medium leading-[1.4]" style={{ color: 'var(--color-purple-800)' }}>
              Track attendance across 12 classes manually
            </p>
          </div>

          {/* Arrow */}
          <div className="hidden md:flex items-center px-3" style={{ color: 'var(--color-purple-300)' }}>
            <svg width="56" height="12" viewBox="0 0 56 12" fill="none">
              <path d="M0 6h52M48 1l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          {/* Step 2 */}
          <div
            className="rounded-xl px-6 py-5 border max-w-[300px] w-full bg-white"
            style={{ borderColor: 'var(--border)', borderStyle: 'dashed' }}
          >
            <div className="flex items-center justify-between text-[12px] mb-2" style={{ color: 'var(--internal-color-caption-foreground)' }}>
              <span>Class</span>
              <span>Status</span>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[13px]">
                <span style={{ color: 'var(--text-primary)' }}>Year 5 Maths</span>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-green-100 text-green-700 font-medium">Done</span>
              </div>
              <div className="flex items-center justify-between text-[13px]">
                <span style={{ color: 'var(--text-primary)' }}>Year 3 English</span>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-red-100 text-red-700 font-medium">Missing</span>
              </div>
              <div className="flex items-center justify-between text-[13px]">
                <span style={{ color: 'var(--text-primary)' }}>Year 6 Science</span>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-green-100 text-green-700 font-medium">Done</span>
              </div>
            </div>
          </div>

          {/* Arrow */}
          <div className="hidden md:flex items-center px-3" style={{ color: 'var(--color-purple-300)' }}>
            <svg width="56" height="12" viewBox="0 0 56 12" fill="none">
              <path d="M0 6h52M48 1l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          {/* Step 3 */}
          <div
            className="rounded-xl px-6 py-5 max-w-[300px] w-full"
            style={{
              backgroundColor: 'rgba(229, 62, 62, 0.08)',
              border: '1px solid rgba(229, 62, 62, 0.2)',
            }}
          >
            <span className="text-[11px] font-semibold uppercase tracking-wide block mb-1.5" style={{ color: '#e53e3e' }}>
              Action needed
            </span>
            <p className="text-[14px] md:text-[15px] font-medium leading-[1.4]" style={{ color: 'var(--text-primary)' }}>
              Chase Year 3 teacher for missing attendance
            </p>
          </div>
        </div>
      </div>

    </section>
  );
};

export default PainPoints;
