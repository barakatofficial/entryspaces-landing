'use client';

import { useEffect, useRef, useState } from 'react';

/* ── Overlay 1: Operations Dashboard ── */
const OperationsOverlay = () => (
  <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-8 md:p-10">
    <div className="grid grid-cols-2 gap-2.5 w-full max-w-[440px]">
      {[
        { label: 'Active Students', value: '47', sub: 'Currently enrolled', color: '#15191E', bg: '#F3F3F7', border: '#E6E6EC' },
        { label: 'Active Classes', value: '9', sub: 'Running this week', color: '#16A34A', bg: '#F0FDF4', border: '#BBF7D0' },
        { label: 'Teacher Accounts', value: '6', sub: 'With app access', color: '#2563EB', bg: '#EFF6FF', border: '#BFDBFE' },
        { label: 'Parent Portals', value: '38', sub: 'Registered & active', color: '#D97706', bg: '#FFFBEB', border: '#FDE68A' },
      ].map((stat) => (
        <div
          key={stat.label}
          className="rounded-xl px-4 py-3.5 border shadow-sm"
          style={{ backgroundColor: stat.bg, borderColor: stat.border }}
        >
          <p className="text-[11px] font-medium mb-1.5" style={{ color: '#8B8D98' }}>{stat.label}</p>
          <p className="text-[26px] font-bold leading-none mb-0.5" style={{ color: stat.color }}>{stat.value}</p>
          <p className="text-[10px]" style={{ color: '#8B8D98' }}>{stat.sub}</p>
        </div>
      ))}
    </div>
  </div>
);

/* ── Overlay 2: Attendance Tracker ── */
const AttendanceOverlay = () => {
  const total = 15;
  const segments = [
    { value: 11, color: '#16A34A', label: 'Present', bg: '#F0FDF4', border: '#BBF7D0' },
    { value: 2,  color: '#D97706', label: 'Late',    bg: '#FFFBEB', border: '#FDE68A' },
    { value: 1,  color: '#2563EB', label: 'Excused', bg: '#EFF6FF', border: '#BFDBFE' },
    { value: 1,  color: '#DC2626', label: 'Absent',  bg: '#FEF2F2', border: '#FECACA' },
  ];

  const radius = 60;
  const inner = 38;
  const cx = 70;
  const cy = 70;
  const gap = 4;
  const arcs: { d: string; fill: string }[] = [];
  let angle = -90;

  segments.forEach((seg) => {
    const sweep = (seg.value / total) * 360 - gap;
    const toRad = (d: number) => (d * Math.PI) / 180;
    const s = toRad(angle);
    const e = toRad(angle + sweep);
    const x1o = cx + radius * Math.cos(s);
    const y1o = cy + radius * Math.sin(s);
    const x2o = cx + radius * Math.cos(e);
    const y2o = cy + radius * Math.sin(e);
    const x1i = cx + inner * Math.cos(e);
    const y1i = cy + inner * Math.sin(e);
    const x2i = cx + inner * Math.cos(s);
    const y2i = cy + inner * Math.sin(s);
    const la = sweep > 180 ? 1 : 0;
    arcs.push({
      d: `M ${x1o} ${y1o} A ${radius} ${radius} 0 ${la} 1 ${x2o} ${y2o} L ${x1i} ${y1i} A ${inner} ${inner} 0 ${la} 0 ${x2i} ${y2i} Z`,
      fill: seg.color,
    });
    angle += sweep + gap;
  });

  return (
    <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-8">
      <div
        className="bg-white rounded-xl p-4 sm:p-5 border shadow-sm w-full max-w-[300px]"
        style={{ borderColor: '#E6E6EC' }}
      >
        <p className="text-sm font-semibold mb-0.5" style={{ color: '#15191E' }}>Today&apos;s Attendance</p>
        <p className="text-xs mb-4" style={{ color: '#8B8D98' }}>Year 5 Maths · marked 2 min ago</p>
        <div className="flex items-center justify-center mb-4">
          <svg className="w-[120px] h-[120px] sm:w-[140px] sm:h-[140px]" viewBox="0 0 140 140">
            {arcs.map((arc, i) => (
              <path key={i} d={arc.d} fill={arc.fill} stroke="#fff" strokeWidth="3" />
            ))}
            <text x="70" y="66" textAnchor="middle" style={{ fontSize: '20px', fontWeight: 700, fill: '#15191E' }}>11</text>
            <text x="70" y="80" textAnchor="middle" style={{ fontSize: '10px', fill: '#8B8D98' }}>present</text>
          </svg>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {segments.map((seg) => (
            <div key={seg.label} className="rounded-lg px-2.5 py-2 border" style={{ backgroundColor: seg.bg, borderColor: seg.border }}>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: seg.color }} />
                <p className="text-[10px] font-semibold" style={{ color: seg.color }}>{seg.label}</p>
              </div>
              <p className="text-base font-bold mt-0.5" style={{ color: '#15191E' }}>{seg.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ── Overlay 3: Payment Overview ── */
const PaymentsOverlay = () => (
  <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-8 md:p-10">
    <div
      className="bg-white rounded-xl border shadow-sm w-full max-w-[340px] overflow-hidden"
      style={{ borderColor: '#E6E6EC' }}
    >
      <div className="px-4 py-3.5 border-b flex items-center justify-between" style={{ borderColor: '#E6E6EC' }}>
        <div>
          <p className="text-sm font-semibold" style={{ color: '#15191E' }}>Invoices — March</p>
          <p className="text-[11px] mt-0.5" style={{ color: '#8B8D98' }}>Updated just now</p>
        </div>
        <div className="text-right">
          <p className="text-[10px]" style={{ color: '#8B8D98' }}>Outstanding</p>
          <p className="text-[18px] font-bold" style={{ color: '#FF5900' }}>£195</p>
        </div>
      </div>
      {[
        { name: 'Ahmed, Sarah', subject: 'Year 5 Maths', amount: '£120', status: 'Overdue', statusBg: '#FEF2F2', statusColor: '#DC2626' },
        { name: 'Patel, James',  subject: 'Year 3 English', amount: '£90',  status: 'Paid',    statusBg: '#F0FDF4', statusColor: '#16A34A' },
        { name: 'Hassan, Omar',  subject: 'Year 6 Science', amount: '£75',  status: 'Pending', statusBg: '#FFFBEB', statusColor: '#D97706' },
      ].map((row) => (
        <div key={row.name} className="flex items-center justify-between px-4 py-3 border-b last:border-0" style={{ borderColor: '#E6E6EC' }}>
          <div>
            <p className="text-[13px] font-medium" style={{ color: '#15191E' }}>{row.name}</p>
            <p className="text-[11px]" style={{ color: '#8B8D98' }}>{row.subject}</p>
          </div>
          <div className="flex items-center gap-3">
            <p className="text-[13px] font-semibold" style={{ color: '#15191E' }}>{row.amount}</p>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md" style={{ backgroundColor: row.statusBg, color: row.statusColor }}>
              {row.status}
            </span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

/* ── Overlay 4: Analytics ── */
const AnalyticsOverlay = () => (
  <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-8 md:p-10">
    <div className="w-full max-w-[380px] space-y-3">
      {/* Revenue forecast */}
      <div className="bg-white rounded-xl p-4 border shadow-sm" style={{ borderColor: '#E6E6EC' }}>
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-[12px] font-semibold" style={{ color: '#15191E' }}>Projected Revenue</p>
            <p className="text-[10px]" style={{ color: '#8B8D98' }}>Based on current enrolment</p>
          </div>
          <p className="text-[20px] font-bold" style={{ color: '#15191E' }}>£4,230</p>
        </div>
        <div className="flex items-end gap-1 h-12">
          {[60, 72, 68, 85, 88, 92, 100].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-sm"
              style={{
                height: `${h}%`,
                backgroundColor: i === 6 ? '#FF5900' : '#F3F3F7',
                opacity: i === 6 ? 1 : 0.6 + i * 0.06,
              }}
            />
          ))}
        </div>
        <div className="flex justify-between mt-1">
          <p className="text-[9px]" style={{ color: '#D0D2DD' }}>Sep</p>
          <p className="text-[9px]" style={{ color: '#FF5900', fontWeight: 600 }}>Mar</p>
        </div>
      </div>

      {/* At-risk students */}
      <div className="bg-white rounded-xl p-4 border shadow-sm" style={{ borderColor: '#E6E6EC' }}>
        <p className="text-[12px] font-semibold mb-2" style={{ color: '#15191E' }}>At-risk students</p>
        {[
          { name: 'Omar Hassan', risk: 'High — 4 absences this month', color: '#DC2626', bg: '#FEF2F2' },
          { name: 'Sarah Chen',  risk: 'Medium — attendance dropping', color: '#D97706', bg: '#FFFBEB' },
        ].map((s) => (
          <div key={s.name} className="flex items-center gap-3 py-1.5">
            <div className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-semibold flex-shrink-0" style={{ backgroundColor: s.bg, color: s.color }}>
              {s.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[12px] font-medium truncate" style={{ color: '#15191E' }}>{s.name}</p>
              <p className="text-[10px] truncate" style={{ color: s.color }}>{s.risk}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

/* ── Cards data ── */
const cards = [
  {
    counter: '01',
    label: 'Operations',
    title: 'One dashboard for your entire centre.',
    description:
      'Students, classes, teachers, and parents — managed from a single hub. Enrol students, assign teachers to classes, control role-based access, and see your operation at a glance.',
    overlay: <OperationsOverlay />,
  },
  {
    counter: '02',
    label: 'Attendance',
    title: 'Teachers mark it in 30 seconds. You see it before the class ends.',
    description:
      'No chasing, no end-of-day reconciliation. Teachers open the app, mark each student present, late, absent, or excused. You see it update in real time. Gaps don\'t happen.',
    overlay: <AttendanceOverlay />,
  },
  {
    counter: '03',
    label: 'Payments',
    title: 'Every invoice, every balance, in one place. Parents see their own.',
    description:
      'Generate invoices per student, track cash and card payments, and see outstanding balances at a glance. Parents log in and see exactly what they owe — they stop calling to ask.',
    overlay: <PaymentsOverlay />,
  },
  {
    counter: '04',
    label: 'Analytics',
    title: 'Know who\'s at risk before they leave.',
    description:
      'Attendance trends by class, teacher, and student. Revenue forecasts based on active enrolments. Student retention signals. Enrolment growth tracking. All in one dashboard.',
    overlay: <AnalyticsOverlay />,
  },
];

const FeatureCards = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const scrollable = containerRef.current.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;
      setScrollProgress(Math.min(Math.max(-rect.top / scrollable, 0), 1));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getStyle = (index: number): React.CSSProperties => {
    const count = cards.length;
    const seg = 1 / (count - 1);
    const visibleAt = index * seg;

    const leaveProgress =
      index < count - 1
        ? Math.min(Math.max((scrollProgress - visibleAt) / seg, 0), 1)
        : 0;

    const enterProgress =
      index > 0
        ? Math.min(Math.max((scrollProgress - (visibleAt - seg)) / seg, 0), 1)
        : 1;

    let scale = 1;
    let translateY = 0;
    const vis: 'visible' | 'hidden' =
      index > 0 && enterProgress <= 0 ? 'hidden' : 'visible';

    if (vis === 'hidden') return { transform: 'translateY(100%)', zIndex: index + 1, position: 'absolute', inset: 0, visibility: 'hidden' };

    if (index > 0 && enterProgress < 1) {
      translateY = 100 * (1 - enterProgress);
    } else if (leaveProgress > 0 && index < count - 1) {
      scale = 1 - leaveProgress * 0.06;
    }

    return {
      transform: `scale(${scale}) translateY(${translateY}%)`,
      zIndex: index + 1,
      position: 'absolute',
      inset: 0,
      visibility: vis,
    };
  };

  return (
    <section className="relative" style={{ backgroundColor: '#F9F9FB' }}>
      {/* Header */}
      <div className="max-w-[1200px] mx-auto px-5 py-20 md:py-28 pb-0">
        <p className="text-[12px] font-semibold uppercase tracking-widest mb-4" style={{ color: '#FF5900' }}>
          How it works
        </p>
        <div className="max-w-[560px]">
          <h2
            className="text-[1.9rem] sm:text-[2.5rem] md:text-[2.75rem] font-bold leading-[1.1] tracking-[-0.025em] mb-4"
            style={{ color: '#15191E' }}
          >
            Built for tuition centres, not schools.
          </h2>
          <p className="text-[15px] md:text-[16px] leading-[1.65]" style={{ color: '#60646C' }}>
            TuitionSpace is designed around how tuition centres actually operate — not a bloated school MIS with features you&apos;ll never use.
          </p>
        </div>
      </div>

      {/* Scroll-stacked cards */}
      <div
        ref={containerRef}
        style={{ height: `${cards.length * 85}svh` }}
        className="relative"
      >
        <div className="sticky top-0 h-screen flex items-center justify-center px-3 sm:px-5 pt-8 md:pt-12">
          <div className="relative w-full max-w-[1200px]" style={{ height: 'min(540px, 80svh)' }}>
            {cards.map((card, index) => (
              <div key={index} style={getStyle(index)}>
                <div
                  className="flex flex-col md:flex-row rounded-2xl border overflow-hidden h-full"
                  style={{
                    backgroundColor: '#ffffff',
                    borderColor: '#E6E6EC',
                    boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
                  }}
                >
                  {/* Text */}
                  <div className="md:flex-1 flex flex-col justify-center px-6 py-6 sm:px-10 md:px-14 sm:py-8 md:py-12">
                    <div className="flex items-center gap-3 mb-5 sm:mb-7">
                      <span
                        className="text-[11px] font-bold tracking-widest uppercase"
                        style={{ color: '#FF5900' }}
                      >
                        {card.counter}
                      </span>
                      <span className="h-px flex-1 max-w-[40px]" style={{ backgroundColor: '#E6E6EC' }} />
                      <span className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: '#8B8D98' }}>
                        {card.label}
                      </span>
                    </div>
                    <h3
                      className="text-[1.15rem] sm:text-[1.5rem] md:text-[1.9rem] font-bold leading-[1.15] tracking-[-0.02em] mb-3 sm:mb-4"
                      style={{ color: '#15191E' }}
                    >
                      {card.title}
                    </h3>
                    <p
                      className="text-[13px] sm:text-[14px] md:text-[15px] leading-[1.65] max-w-[400px]"
                      style={{ color: '#60646C' }}
                    >
                      {card.description}
                    </p>
                  </div>

                  {/* Visual */}
                  <div
                    className="md:flex-1 relative overflow-hidden min-h-[220px] sm:min-h-[260px] md:min-h-0"
                    style={{ backgroundColor: '#F9F9FB' }}
                  >
                    {card.overlay}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureCards;
