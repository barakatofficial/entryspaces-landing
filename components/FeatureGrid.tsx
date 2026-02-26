'use client';

const features = [
  {
    title: 'Student Profiles',
    description: 'Detailed records for every student — contact info, enrolment history, and notes all in one place.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    title: 'Attendance Tracking',
    description: 'Mark attendance in seconds. Present, absent, late, and excused — tracked automatically per class.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
      </svg>
    ),
  },
  {
    title: 'Parent Portal',
    description: 'Parents see attendance, updates, and announcements in real time. No more chasing.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87" />
        <path d="M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
  },
  {
    title: 'Class Management',
    description: 'Create classes, assign teachers, set schedules, and manage capacity effortlessly.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    title: 'Analytics & Reports',
    description: 'Visual dashboards with attendance trends, performance data, and exportable reports.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 20V10" />
        <path d="M12 20V4" />
        <path d="M6 20v-6" />
      </svg>
    ),
  },
  {
    title: 'Teacher Accounts',
    description: 'Teachers get their own login to mark attendance and manage their classes independently.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z" />
        <path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z" />
      </svg>
    ),
  },
  {
    title: 'Notifications',
    description: 'Instant alerts for parents and staff — attendance updates, announcements, and reminders.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 01-3.46 0" />
      </svg>
    ),
  },
  {
    title: 'Scheduling',
    description: 'Set recurring timetables, manage rooms, and avoid conflicts automatically.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
];

const FeatureGrid = () => {
  return (
    <section className="relative py-16 md:py-24 overflow-hidden" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="max-w-[1250px] mx-auto px-5">
        {/* Header */}
        <div className="max-w-[600px] mb-10 md:mb-14">
          <h2
            className="text-[1.75rem] sm:text-[2.25rem] md:text-[2.75rem] font-bold leading-[1.1] tracking-[-0.02em] mb-4"
            style={{ color: 'var(--color-purple-800)' }}
          >
            Everything you need, built in.
          </h2>
          <p
            className="text-[15px] md:text-[17px] leading-[1.6]"
            style={{ color: 'var(--internal-color-accent-foreground)' }}
          >
            Every feature your learning centre needs — all included from day one.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1"
              style={{
                backgroundColor: '#ffffff',
                borderColor: '#e8e5ea',
                boxShadow: '0 2px 8px rgba(82, 47, 128, 0.04)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 8px 28px rgba(82, 47, 128, 0.1)';
                e.currentTarget.style.borderColor = 'var(--color-purple-200)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(82, 47, 128, 0.04)';
                e.currentTarget.style.borderColor = '#e8e5ea';
              }}
            >
              {/* Icon */}
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center mb-4"
                style={{ backgroundColor: 'var(--color-purple-100)', color: 'var(--color-purple-600)' }}
              >
                {feature.icon}
              </div>

              {/* Title */}
              <h3
                className="text-[15px] font-semibold mb-1.5"
                style={{ color: 'var(--color-purple-800)' }}
              >
                {feature.title}
              </h3>

              {/* Description */}
              <p
                className="text-[13px] leading-[1.55]"
                style={{ color: 'var(--internal-color-accent-foreground)' }}
              >
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureGrid;
