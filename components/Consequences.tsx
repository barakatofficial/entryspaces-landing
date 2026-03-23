'use client';

const Consequences = () => {
  return (
    <section className="relative pt-8 md:pt-12 pb-10 md:pb-16 overflow-hidden" style={{ backgroundColor: 'var(--bg-primary)' }}>

      {/* Vertical grid lines + top border — matching PainPoints */}
      <div className="absolute inset-0 max-w-[1250px] mx-auto pointer-events-none" style={{ zIndex: 1 }}>
        <div className="absolute left-5 top-0 bottom-0 w-px" style={{ backgroundColor: 'var(--internal-color-default-stroke)' }} />
        <div className="absolute right-5 top-0 bottom-0 w-px" style={{ backgroundColor: 'var(--internal-color-default-stroke)' }} />
        <div className="absolute left-5 right-5 top-0 h-px" style={{ backgroundColor: 'var(--internal-color-default-stroke)' }} />
      </div>

      {/* Dot grid background — contained within the outline rails, denser and more visible */}
      <div
        className="absolute inset-0 max-w-[1250px] mx-auto pointer-events-none"
        style={{ zIndex: 0 }}
      >
        <div
          className="absolute top-0 bottom-0 left-5 right-5"
          style={{
            backgroundImage: 'radial-gradient(circle, var(--color-purple-300) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
            maskImage: 'linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.4) 50%, transparent 90%)',
            WebkitMaskImage: 'linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.4) 50%, transparent 90%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1250px] mx-auto px-5">
        {/* Title + description */}
        <div className="text-center max-w-[750px] mx-auto mb-8 md:mb-12">
          <h2
            className="text-[1.75rem] sm:text-[2.75rem] md:text-[3.5rem] font-bold leading-[1.08] tracking-[-0.03em] mb-5"
            style={{ color: 'var(--color-purple-800)' }}
          >
            Poor tuition management<br />costs you families.
          </h2>
          <p
            className="text-[15px] md:text-[17px] leading-[1.6] max-w-[520px] mx-auto"
            style={{ color: 'var(--internal-color-accent-foreground)' }}
          >
            Every missed register is a parent who loses confidence. Every delayed update is a family that considers leaving your tuition centre.
          </p>
        </div>

        {/* Three floating cards — overlapping layout */}
        <div className="relative h-[380px] hidden md:block">

          {/* Left card — Declining chart */}
          <div
            className="absolute bg-white rounded-xl p-6 shadow-lg border w-[320px]"
            style={{
              borderColor: 'var(--border-subtle)',
              transform: 'rotate(-3deg)',
              zIndex: 2,
              left: '30px',
              top: '30px',
            }}
          >
            <div className="flex items-center justify-between mb-1">
              <p className="text-[14px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                Student Attendance
              </p>
              <span className="text-[11px] px-2 py-0.5 rounded-lg bg-red-100 text-red-600 font-semibold">
                ↓ 23%
              </span>
            </div>
            <p className="text-[12px] mb-4" style={{ color: 'var(--internal-color-caption-foreground)' }}>
              Declining over the last 30 days
            </p>
            {/* Stat row */}
            <div className="flex gap-4 mb-4">
              <div>
                <p className="text-[20px] font-bold leading-none" style={{ color: '#e53e3e' }}>67%</p>
                <p className="text-[10px] mt-1" style={{ color: 'var(--internal-color-caption-foreground)' }}>This week</p>
              </div>
              <div className="w-px" style={{ backgroundColor: 'var(--border-subtle)' }} />
              <div>
                <p className="text-[20px] font-bold leading-none" style={{ color: 'var(--text-primary)' }}>87%</p>
                <p className="text-[10px] mt-1" style={{ color: 'var(--internal-color-caption-foreground)' }}>Last month</p>
              </div>
            </div>
            {/* Chart */}
            <svg viewBox="0 0 280 80" className="w-full h-auto" fill="none">
              <path
                d="M0 12 Q35 14 70 22 T140 40 T210 58 T280 72"
                stroke="#e53e3e"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M0 12 Q35 14 70 22 T140 40 T210 58 T280 72 V80 H0 Z"
                fill="url(#redGrad)"
                opacity="0.12"
              />
              <defs>
                <linearGradient id="redGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#e53e3e" />
                  <stop offset="100%" stopColor="#e53e3e" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
            <div className="flex justify-between text-[10px] mt-2" style={{ color: 'var(--internal-color-caption-foreground)' }}>
              <span>Week 1</span>
              <span>Week 2</span>
              <span>Week 3</span>
              <span>Week 4</span>
            </div>
          </div>

          {/* Center card — Parent email (compact vertically) */}
          <div
            className="absolute left-1/2 bg-white rounded-xl px-7 py-4 shadow-2xl border w-[520px]"
            style={{
              borderColor: 'var(--border-subtle)',
              transform: 'translateX(-50%)',
              top: '30px',
              zIndex: 4,
            }}
          >
            <div className="flex items-center justify-between mb-2">
              <p className="text-[14px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                Withdrawing My Child Due to Poor Communication
              </p>
              <div className="flex items-center gap-1.5 ml-3 flex-shrink-0">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M11.375 4.375H10.5V3.125C10.5 3.01 10.457 2.9 10.375 2.82C10.293 2.738 10.183 2.695 10.068 2.695H3.568C3.453 2.695 3.343 2.738 3.261 2.82C3.179 2.9 3.136 3.01 3.136 3.125V4.375H2.261C1.69 4.375 1.25 4.79 1.25 5.295V8.375C1.25 8.49 1.293 8.6 1.375 8.68C1.457 8.762 1.567 8.805 1.682 8.805H3.136V10.055C3.136 10.17 3.179 10.28 3.261 10.362C3.343 10.444 3.453 10.487 3.568 10.487H10.068C10.183 10.487 10.293 10.444 10.375 10.362C10.457 10.28 10.5 10.17 10.5 10.055V8.805H11.818C11.933 8.805 12.043 8.762 12.125 8.68C12.207 8.6 12.25 8.49 12.25 8.375V5.295C12.25 4.79 11.81 4.375 11.375 4.375Z" fill="#888"/></svg>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M11.375 5.25L9.625 7.5C9.558 7.57 9.467 7.61 9.375 7.61C9.283 7.61 9.192 7.57 9.125 7.5C9.058 7.43 9.02 7.34 9.02 7.245C9.02 7.15 9.058 7.06 9.125 6.99L10.625 5.5H7C5.9 5.5 4.85 5.94 4.08 6.71C3.31 7.48 2.875 8.53 2.875 9.625C2.875 9.74 2.832 9.85 2.75 9.93C2.668 10.01 2.558 10.055 2.443 10.055C2.328 10.055 2.218 10.01 2.136 9.93C2.054 9.85 2.011 9.74 2.011 9.625C2.012 8.33 2.527 7.09 3.44 6.18C4.355 5.265 5.594 4.75 6.886 4.75H10.482L8.982 3.25C8.947 3.215 8.92 3.174 8.9 3.128C8.882 3.083 8.873 3.034 8.873 2.985C8.873 2.936 8.882 2.887 8.9 2.842C8.92 2.796 8.947 2.755 8.982 2.72C9.05 2.65 9.145 2.61 9.245 2.61C9.345 2.61 9.44 2.65 9.508 2.72L11.508 4.72C11.543 4.755 11.57 4.796 11.59 4.842C11.608 4.887 11.618 4.936 11.618 4.985C11.618 5.034 11.608 5.083 11.59 5.128C11.57 5.174 11.543 5.215 11.508 5.25H11.375Z" fill="#888"/></svg>
              </div>
            </div>
            <div className="flex items-center gap-2.5 mb-2.5">
              <div
                className="w-7 h-7 rounded flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: 'rgba(82, 47, 128, 0.1)' }}
              >
                <svg width="14" height="14" viewBox="0 0 38 39" fill="none">
                  <path d="M27 11H11C9.9 11 9 11.9 9 13V25C9 26.1 9.9 27 11 27H27C28.1 27 29 26.1 29 25V13C29 11.9 28.1 11 27 11ZM27 15L19 20L11 15V13L19 18L27 13V15Z" fill="var(--color-purple-600)"/>
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-medium" style={{ color: 'var(--text-primary)' }}>Fatima Ahmed</p>
                <p className="text-[10.5px]" style={{ color: 'var(--internal-color-caption-foreground)' }}>fatima.ahmed@email.com</p>
              </div>
              <p className="text-[10.5px] flex-shrink-0" style={{ color: 'var(--internal-color-caption-foreground)' }}>
                Mon, Feb 10, 9:14 AM
              </p>
            </div>
            <div className="text-[12.5px] leading-[1.55]" style={{ color: 'var(--internal-color-accent-foreground)' }}>
              <p>Dear Admin,</p>
              <p className="mt-1.5">
                I have been trying to get updates on my son&apos;s progress for weeks now, but I never receive any reports or attendance updates. We will not be able to continue.
              </p>
              <p className="mt-1.5">Best regards, Fatima</p>
            </div>
            <div className="flex gap-2 mt-3 pt-2.5" style={{ borderTop: '1px solid var(--border-subtle)' }}>
              <div className="flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-md border cursor-default" style={{ borderColor: 'var(--border)', color: 'var(--text-primary)' }}>
                <svg width="11" height="11" viewBox="0 0 12 13" fill="none"><path d="M10.875 9.42C10.875 9.52 10.836 9.61 10.765 9.685C10.695 9.755 10.6 9.795 10.5 9.795C10.4 9.795 10.305 9.755 10.235 9.685C10.165 9.61 10.125 9.52 10.125 9.42C10.124 8.326 9.689 7.278 8.916 6.504C8.142 5.731 7.094 5.296 6 5.295H2.405L4.015 6.904C4.086 6.975 4.125 7.07 4.125 7.17C4.125 7.27 4.086 7.365 4.015 7.435C3.945 7.505 3.85 7.545 3.75 7.545C3.65 7.545 3.555 7.505 3.485 7.435L1.235 5.185C1.2 5.15 1.172 5.109 1.153 5.063C1.135 5.018 1.125 4.969 1.125 4.92C1.125 4.87 1.135 4.822 1.153 4.776C1.172 4.731 1.2 4.689 1.235 4.654L3.485 2.404C3.555 2.334 3.65 2.294 3.75 2.294C3.85 2.294 3.945 2.334 4.015 2.404C4.086 2.475 4.125 2.57 4.125 2.67C4.125 2.77 4.086 2.865 4.015 2.935L2.405 4.545H6C7.293 4.546 8.532 5.06 9.446 5.974C10.36 6.888 10.874 8.127 10.875 9.42Z" fill="#525252"/></svg>
                Reply
              </div>
              <div className="flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-md border cursor-default" style={{ borderColor: 'var(--border)', color: 'var(--text-primary)' }}>
                <svg width="11" height="11" viewBox="0 0 12 13" fill="none"><path d="M10.765 5.185L8.515 7.435C8.445 7.505 8.35 7.545 8.25 7.545C8.15 7.545 8.055 7.505 7.985 7.435C7.914 7.365 7.875 7.27 7.875 7.17C7.875 7.07 7.914 6.975 7.985 6.904L9.595 5.295H6C4.906 5.296 3.858 5.731 3.085 6.504C2.311 7.278 1.876 8.326 1.875 9.42C1.875 9.52 1.836 9.61 1.765 9.685C1.695 9.755 1.6 9.795 1.5 9.795C1.4 9.795 1.305 9.755 1.235 9.685C1.165 9.61 1.125 9.52 1.125 9.42C1.126 8.127 1.64 6.888 2.554 5.974C3.468 5.06 4.707 4.546 6 4.545H9.595L7.985 2.935C7.95 2.9 7.922 2.859 7.903 2.813C7.885 2.768 7.875 2.719 7.875 2.67C7.875 2.62 7.885 2.572 7.903 2.526C7.922 2.481 7.95 2.439 7.985 2.404C8.055 2.334 8.15 2.294 8.25 2.294C8.3 2.294 8.348 2.304 8.394 2.323C8.439 2.342 8.48 2.37 8.515 2.404L10.765 4.654C10.8 4.689 10.828 4.731 10.847 4.776C10.866 4.822 10.875 4.87 10.875 4.92C10.875 4.969 10.866 5.018 10.847 5.063C10.828 5.109 10.8 5.15 10.765 5.185Z" fill="#525252"/></svg>
                Forward
              </div>
            </div>
          </div>

          {/* Right cards — Withdrawn families (stacked, overlapping) */}
          <div
            className="absolute"
            style={{ right: '60px', top: '30px', zIndex: 1 }}
          >
            {/* Back card — peeking out behind */}
            <div
              className="absolute bg-white rounded-xl px-8 py-9 shadow-md border w-[305px]"
              style={{
                borderColor: 'var(--border-subtle)',
                transform: 'rotate(4deg) translate(6px, -6px)',
                zIndex: 1,
              }}
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-[14px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                  Ahmed Family
                </p>
                <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-red-100 text-red-600 font-semibold">
                  Withdrawn
                </span>
              </div>
              <div className="flex items-center justify-between text-[12px] mb-2.5" style={{ color: 'var(--internal-color-caption-foreground)' }}>
                <span>3 students enrolled</span>
                <span>Since Sep 2023</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-red-400" />
                <p className="text-[12px]" style={{ color: 'var(--internal-color-caption-foreground)' }}>
                  Reason: Poor communication
                </p>
              </div>
            </div>
            {/* Front card */}
            <div
              className="relative bg-white rounded-xl px-8 py-9 shadow-xl border w-[305px]"
              style={{
                borderColor: 'var(--border-subtle)',
                transform: 'rotate(1deg) translateY(80px) translateX(-12px)',
                zIndex: 2,
              }}
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-[14px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                  Khan Family
                </p>
                <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-red-100 text-red-600 font-semibold">
                  Withdrawn
                </span>
              </div>
              <div className="flex items-center justify-between text-[12px] mb-2.5" style={{ color: 'var(--internal-color-caption-foreground)' }}>
                <span>12 students enrolled</span>
                <span>Since Jan 2022</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-red-400" />
                <p className="text-[12px]" style={{ color: 'var(--internal-color-caption-foreground)' }}>
                  Reason: No attendance tracking
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Mobile layout — stacked vertically */}
        <div className="flex flex-col items-center gap-6 md:hidden">
          {/* Email card */}
          <div className="bg-white rounded-xl p-5 shadow-xl border w-full max-w-[380px]" style={{ borderColor: 'var(--border-subtle)' }}>
            <p className="text-[14px] font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
              Withdrawing My Child Due to Poor Communication
            </p>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-[11px] font-semibold text-white flex-shrink-0" style={{ backgroundColor: 'var(--color-purple-400)' }}>FA</div>
              <div>
                <p className="text-[13px] font-medium" style={{ color: 'var(--text-primary)' }}>Fatima Ahmed</p>
                <p className="text-[11px]" style={{ color: 'var(--internal-color-caption-foreground)' }}>fatima.ahmed@email.com</p>
              </div>
            </div>
            <p className="text-[13px] leading-[1.6]" style={{ color: 'var(--internal-color-accent-foreground)' }}>
              I have been trying to get updates on my son&apos;s progress for weeks now, but I never receive any reports. We will not be able to continue.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Consequences;
