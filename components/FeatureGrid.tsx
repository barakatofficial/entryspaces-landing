'use client';

const features = [
  {
    title: 'Student Profiles',
    description: 'Enrolment records, medical notes, registration dates, and full attendance history — all in one place.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    title: 'Attendance Tracking',
    description: 'Present, absent, late, excused — tracked by teachers in the app. Admin sees it update in real time.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
      </svg>
    ),
  },
  {
    title: 'Class Scheduling',
    description: 'Create classes, assign teachers, manage recurring timetables, and handle room conflicts automatically.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    title: 'Teacher Accounts',
    description: 'Role-based access so teachers see only their classes. They mark attendance independently — without needing admin.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z" />
        <path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z" />
      </svg>
    ),
  },
  {
    title: 'Invoicing & Payments',
    description: 'Generate invoices per student, collect cash and card payments, and track outstanding balances in one view.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="4" width="22" height="16" rx="2" />
        <line x1="1" y1="10" x2="23" y2="10" />
      </svg>
    ),
  },
  {
    title: 'Parent Portal',
    description: 'Parents see attendance records, payment history, and announcements without calling or messaging you.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87" />
        <path d="M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
  },
  {
    title: 'Announcements & Messaging',
    description: 'Send announcements to all parents or specific groups. Direct messaging between staff and parents, in-platform.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
      </svg>
    ),
  },
  {
    title: 'Analytics & Forecasting',
    description: 'Revenue projections, attendance trends, student retention signals, and enrolment growth — at a glance.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 20V10" />
        <path d="M12 20V4" />
        <path d="M6 20v-6" />
      </svg>
    ),
  },
];

const FeatureGrid = () => {
  return (
    <section className="relative py-20 md:py-28" style={{ backgroundColor: '#ffffff' }}>
      <div className="max-w-[1200px] mx-auto px-5">

        <div className="max-w-[560px] mb-12 md:mb-16">
          <p className="text-[12px] font-semibold uppercase tracking-widest mb-4" style={{ color: '#FF5900' }}>
            Everything included
          </p>
          <h2
            className="text-[1.9rem] sm:text-[2.5rem] md:text-[2.75rem] font-bold leading-[1.1] tracking-[-0.025em] mb-4"
            style={{ color: '#15191E' }}
          >
            Every feature you need, from day one.
          </h2>
          <p className="text-[15px] md:text-[16px] leading-[1.65]" style={{ color: '#60646C' }}>
            No add-ons. No tiers that gate the basics. Every feature below is included in your plan.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-xl border p-5 transition-all duration-200 hover:-translate-y-0.5 cursor-default"
              style={{
                backgroundColor: '#ffffff',
                borderColor: '#E6E6EC',
                boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = '0 6px 24px rgba(0,0,0,0.08)';
                (e.currentTarget as HTMLElement).style.borderColor = '#D0D2DD';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = '0 1px 4px rgba(0,0,0,0.04)';
                (e.currentTarget as HTMLElement).style.borderColor = '#E6E6EC';
              }}
            >
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center mb-4"
                style={{ backgroundColor: '#F3F3F7', color: '#15191E' }}
              >
                {f.icon}
              </div>
              <h3 className="text-[14px] font-semibold mb-1.5" style={{ color: '#15191E' }}>
                {f.title}
              </h3>
              <p className="text-[13px] leading-[1.55]" style={{ color: '#60646C' }}>
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureGrid;
