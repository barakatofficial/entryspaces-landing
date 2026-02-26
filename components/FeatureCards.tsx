'use client';

import { useEffect, useRef, useState } from 'react';

/* ── Overlay for Card 1: Stat Cards Grid ── */
const ManageOverlay = () => (
  <div className="absolute inset-0 flex items-center justify-center p-3 sm:p-6 md:p-10">
    <div className="grid grid-cols-2 gap-2 sm:gap-3 w-full max-w-[480px]">
      {/* Active Students - Purple */}
      <div className="rounded-lg px-3 py-2.5 sm:px-5 sm:py-3.5 border shadow-md" style={{ background: 'linear-gradient(to bottom right, #e9e4f0, #f5f3f7, #ffffff)', borderColor: '#d3c9e1' }}>
        <p className="text-[11px] sm:text-sm font-medium mb-1 sm:mb-2" style={{ color: '#7c787e' }}>Active Students</p>
        <p className="text-xl sm:text-3xl font-bold mb-0.5 sm:mb-1" style={{ color: '#1a161c' }}>21</p>
        <p className="text-[10px] sm:text-xs" style={{ color: '#7c787e' }}>Currently enrolled</p>
      </div>
      {/* Active Classes - Green */}
      <div className="rounded-lg px-3 py-2.5 sm:px-5 sm:py-3.5 border shadow-md" style={{ background: 'linear-gradient(to bottom right, #dcfce7, #f0fdf4, #ffffff)', borderColor: '#bbf7d0' }}>
        <p className="text-[11px] sm:text-sm font-medium mb-1 sm:mb-2" style={{ color: '#7c787e' }}>Active Classes</p>
        <p className="text-xl sm:text-3xl font-bold mb-0.5 sm:mb-1" style={{ color: '#1a161c' }}>5</p>
        <p className="text-[10px] sm:text-xs" style={{ color: '#7c787e' }}>Currently running</p>
      </div>
      {/* Total Parents - Blue */}
      <div className="rounded-lg px-3 py-2.5 sm:px-5 sm:py-3.5 border shadow-md" style={{ background: 'linear-gradient(to bottom right, #dbeafe, #eff6ff, #ffffff)', borderColor: '#bfdbfe' }}>
        <p className="text-[11px] sm:text-sm font-medium mb-1 sm:mb-2" style={{ color: '#7c787e' }}>Total Parents</p>
        <p className="text-xl sm:text-3xl font-bold mb-0.5 sm:mb-1" style={{ color: '#1a161c' }}>6</p>
        <p className="text-[10px] sm:text-xs" style={{ color: '#7c787e' }}>Registered parents</p>
      </div>
      {/* Total Teachers - Yellow */}
      <div className="rounded-lg px-3 py-2.5 sm:px-5 sm:py-3.5 border shadow-md" style={{ background: 'linear-gradient(to bottom right, #fef5d8, #fffbf0, #ffffff)', borderColor: '#fcebb3' }}>
        <p className="text-[11px] sm:text-sm font-medium mb-1 sm:mb-2" style={{ color: '#7c787e' }}>Total Teachers</p>
        <p className="text-xl sm:text-3xl font-bold mb-0.5 sm:mb-1" style={{ color: '#1a161c' }}>4</p>
        <p className="text-[10px] sm:text-xs" style={{ color: '#7c787e' }}>Teaching staff</p>
      </div>
    </div>
  </div>
);

/* ── Overlay for Card 2: Attendance Pie Chart ── */
const AttendanceOverlay = () => {
  // Pie chart data: Present=11, Late=2, Excused=1, Absent=1 (total=15)
  const total = 15;
  const segments = [
    { value: 11, color: 'url(#gradPresent)', label: 'Present', dotColor: '#388b0b', labelColor: '#235607', bg: 'linear-gradient(to bottom right, #dcfce7, #f0fdf4, #ffffff)', border: '#bbf7d0' },
    { value: 2, color: 'url(#gradLate)', label: 'Late', dotColor: '#522F80', labelColor: '#311c4d', bg: 'linear-gradient(to bottom right, #e9e4f0, #f5f3f7, #ffffff)', border: '#d3c9e1' },
    { value: 1, color: 'url(#gradExcused)', label: 'Excused', dotColor: '#2563eb', labelColor: '#1e40af', bg: 'linear-gradient(to bottom right, #dbeafe, #eff6ff, #ffffff)', border: '#bfdbfe' },
    { value: 1, color: 'url(#gradAbsent)', label: 'Absent', dotColor: '#e8b627', labelColor: '#a67810', bg: 'linear-gradient(to bottom right, #fef5d8, #fffbf0, #ffffff)', border: '#fcebb3' },
  ];

  // Build SVG arcs
  const radius = 70;
  const innerRadius = 45;
  const cx = 80;
  const cy = 80;
  const gap = 3; // degrees gap between segments

  const arcs: { d: string; fill: string }[] = [];
  let currentAngle = -90; // start from top

  segments.forEach((seg) => {
    const sweepDeg = (seg.value / total) * 360 - gap;
    const startRad = (currentAngle * Math.PI) / 180;
    const endRad = ((currentAngle + sweepDeg) * Math.PI) / 180;

    const x1Outer = cx + radius * Math.cos(startRad);
    const y1Outer = cy + radius * Math.sin(startRad);
    const x2Outer = cx + radius * Math.cos(endRad);
    const y2Outer = cy + radius * Math.sin(endRad);
    const x1Inner = cx + innerRadius * Math.cos(endRad);
    const y1Inner = cy + innerRadius * Math.sin(endRad);
    const x2Inner = cx + innerRadius * Math.cos(startRad);
    const y2Inner = cy + innerRadius * Math.sin(startRad);

    const largeArc = sweepDeg > 180 ? 1 : 0;

    const d = [
      `M ${x1Outer} ${y1Outer}`,
      `A ${radius} ${radius} 0 ${largeArc} 1 ${x2Outer} ${y2Outer}`,
      `L ${x1Inner} ${y1Inner}`,
      `A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${x2Inner} ${y2Inner}`,
      'Z',
    ].join(' ');

    arcs.push({ d, fill: seg.color });
    currentAngle += sweepDeg + gap;
  });

  return (
    <div className="absolute inset-0 flex items-center justify-center p-3 sm:p-6 md:p-8">
      <div className="bg-white rounded-xl p-3 sm:p-5 border shadow-md w-full max-w-[300px] sm:max-w-[340px]" style={{ borderColor: '#e8e5ea' }}>
        <div className="mb-2 sm:mb-3">
          <h4 className="text-base sm:text-lg font-semibold" style={{ color: '#1a161c' }}>Attendance</h4>
          <p className="text-xs sm:text-sm mt-0.5" style={{ color: '#7c787e' }}>Overall breakdown</p>
        </div>

        {/* SVG Donut Chart */}
        <div className="flex items-center justify-center" style={{ height: 'clamp(100px, 20vw, 160px)' }}>
          <svg className="w-[100px] h-[100px] sm:w-[160px] sm:h-[160px]" viewBox="0 0 160 160">
            <defs>
              <linearGradient id="gradPresent" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#86efac" stopOpacity={0.9} />
                <stop offset="100%" stopColor="#388b0b" stopOpacity={1} />
              </linearGradient>
              <linearGradient id="gradLate" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#a893c4" stopOpacity={0.9} />
                <stop offset="100%" stopColor="#522F80" stopOpacity={1} />
              </linearGradient>
              <linearGradient id="gradExcused" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#93c5fd" stopOpacity={0.9} />
                <stop offset="100%" stopColor="#2563eb" stopOpacity={1} />
              </linearGradient>
              <linearGradient id="gradAbsent" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f9da7f" stopOpacity={0.9} />
                <stop offset="100%" stopColor="#e8b627" stopOpacity={1} />
              </linearGradient>
            </defs>
            {arcs.map((arc, i) => (
              <path key={i} d={arc.d} fill={arc.fill} stroke="#fff" strokeWidth="3" />
            ))}
          </svg>
        </div>

        {/* Legend Stats */}
        <div className="grid grid-cols-2 gap-1.5 sm:gap-2 mt-2 sm:mt-3 pt-2 sm:pt-3" style={{ borderTop: '1px solid #e8e5ea' }}>
          {segments.map((seg) => (
            <div
              key={seg.label}
              className="rounded-lg p-1.5 sm:p-2.5 border"
              style={{ background: seg.bg, borderColor: seg.border }}
            >
              <div className="flex items-center gap-1 sm:gap-1.5 mb-0.5">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full" style={{ backgroundColor: seg.dotColor }} />
                <p className="text-[8px] sm:text-[10px] font-semibold uppercase tracking-wide" style={{ color: seg.labelColor }}>{seg.label}</p>
              </div>
              <p className="text-sm sm:text-base font-bold" style={{ color: '#1a161c' }}>{seg.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ── Overlay for Card 3: Student Card ── */
const StudentOverlay = () => (
  <div className="absolute inset-0 flex items-center justify-center p-3 sm:p-6 md:p-8">
    <div className="bg-white rounded-lg border overflow-hidden relative w-full max-w-[280px] sm:max-w-[340px] shadow-md" style={{ borderColor: '#e8e5ea' }}>
      {/* Background blob accents */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-10 -right-6 w-32 h-32 rounded-full opacity-100"
          style={{ background: 'radial-gradient(circle, rgba(82, 47, 128, 0.12) 0%, rgba(82, 47, 128, 0) 65%)' }}
        />
        <div
          className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full opacity-100"
          style={{ background: 'radial-gradient(circle, rgba(82, 47, 128, 0.08) 0%, rgba(82, 47, 128, 0) 70%)' }}
        />
      </div>

      {/* Header */}
      <div className="p-3 sm:p-5 pb-2 sm:pb-4 relative">
        <div className="flex items-start justify-between mb-1">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-full flex items-center justify-center font-semibold text-xs sm:text-base" style={{ backgroundColor: '#e8e5ea', color: '#3d393f' }}>
              AK
            </div>
            <div>
              <h4 className="text-sm sm:text-lg font-semibold" style={{ color: '#1a161c' }}>James Smith</h4>
              <p className="text-xs sm:text-sm" style={{ color: '#7c787e' }}>Male</p>
            </div>
          </div>
          <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md text-[10px] sm:text-xs font-semibold" style={{ backgroundColor: '#dcfce7', color: '#235607' }}>
            Active
          </span>
        </div>
      </div>

      {/* Info Rows */}
      <div className="px-3 pb-3 sm:px-5 sm:pb-5 space-y-2">
        {/* Age Row - Purple */}
        <div className="flex items-center gap-2 sm:gap-3 rounded-lg p-2 sm:p-3 border" style={{ backgroundColor: '#f5f3f7', borderColor: '#e9e4f0' }}>
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center shadow-sm" style={{ backgroundColor: '#522F80' }}>
            <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>
          <div>
            <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-wide" style={{ color: '#522F80' }}>Age</p>
            <p className="text-xs sm:text-sm font-semibold" style={{ color: '#1a161c' }}>9 years old</p>
          </div>
        </div>

        {/* Date of Birth Row - Green */}
        <div className="flex items-center gap-2 sm:gap-3 rounded-lg p-2 sm:p-3 border" style={{ backgroundColor: '#f0fdf4', borderColor: '#dcfce7' }}>
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center shadow-sm" style={{ backgroundColor: '#388b0b' }}>
            <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
          </div>
          <div>
            <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-wide" style={{ color: '#388b0b' }}>Date of Birth</p>
            <p className="text-xs sm:text-sm font-semibold" style={{ color: '#1a161c' }}>15 Mar 2016</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

/* ── Overlay for Card 4: Platform Roles ── */
const PlatformOverlay = () => (
  <div className="absolute inset-0 flex items-center justify-center p-3 sm:p-6 md:p-8">
    <div className="w-full max-w-[300px] sm:max-w-[380px] space-y-2 sm:space-y-3">
      {/* Admin Hub Card */}
      <div className="bg-white rounded-lg p-3 sm:p-4 border shadow-md" style={{ borderColor: '#e8e5ea' }}>
        <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center shadow-sm" style={{ backgroundColor: '#522F80' }}>
            <svg className="w-3.5 h-3.5 sm:w-[18px] sm:h-[18px]" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
            </svg>
          </div>
          <div>
            <p className="text-xs sm:text-sm font-semibold" style={{ color: '#1a161c' }}>Admin Dashboard</p>
            <p className="text-[10px] sm:text-xs" style={{ color: '#7c787e' }}>Full control over your institution</p>
          </div>
        </div>
        <div className="h-px mb-2 sm:mb-3" style={{ backgroundColor: '#e8e5ea' }} />
        {/* Three role rows */}
        <div className="space-y-1.5 sm:space-y-2">
          {/* Teachers */}
          <div className="flex items-center justify-between rounded-lg p-2 sm:p-2.5 border" style={{ backgroundColor: '#fffbf0', borderColor: '#fcebb3' }}>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs font-semibold" style={{ backgroundColor: '#fef5d8', color: '#a67810' }}>
                <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5" viewBox="0 0 24 24" fill="none" stroke="#a67810" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <div>
                <p className="text-[11px] sm:text-xs font-semibold" style={{ color: '#1a161c' }}>Teachers</p>
                <p className="text-[9px] sm:text-[10px]" style={{ color: '#7c787e' }}>Manage classes & attendance</p>
              </div>
            </div>
            <span className="text-base sm:text-lg font-bold" style={{ color: '#a67810' }}>4</span>
          </div>
          {/* Parents */}
          <div className="flex items-center justify-between rounded-lg p-2 sm:p-2.5 border" style={{ backgroundColor: '#eff6ff', borderColor: '#bfdbfe' }}>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs font-semibold" style={{ backgroundColor: '#dbeafe', color: '#1e40af' }}>
                <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5" viewBox="0 0 24 24" fill="none" stroke="#1e40af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <div>
                <p className="text-[11px] sm:text-xs font-semibold" style={{ color: '#1a161c' }}>Parents</p>
                <p className="text-[9px] sm:text-[10px]" style={{ color: '#7c787e' }}>View progress & updates</p>
              </div>
            </div>
            <span className="text-base sm:text-lg font-bold" style={{ color: '#1e40af' }}>6</span>
          </div>
          {/* Students */}
          <div className="flex items-center justify-between rounded-lg p-2 sm:p-2.5 border" style={{ backgroundColor: '#f5f3f7', borderColor: '#d3c9e1' }}>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs font-semibold" style={{ backgroundColor: '#e9e4f0', color: '#422666' }}>
                <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5" viewBox="0 0 24 24" fill="none" stroke="#422666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
                </svg>
              </div>
              <div>
                <p className="text-[11px] sm:text-xs font-semibold" style={{ color: '#1a161c' }}>Students</p>
                <p className="text-[9px] sm:text-[10px]" style={{ color: '#7c787e' }}>Enrolled & managed</p>
              </div>
            </div>
            <span className="text-base sm:text-lg font-bold" style={{ color: '#422666' }}>21</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

/* ── Card Data ── */
const cards = [
  {
    counter: '1/4',
    title: 'Manage your entire institution',
    description:
      'From enrolment to graduation, manage classes, students, and teachers all from one centralised dashboard. No more scattered spreadsheets.',
    image: '/prop.jpeg',
    overlay: <ManageOverlay />,
  },
  {
    counter: '2/4',
    title: 'Track attendance effortlessly',
    description:
      'Automated registers that take seconds, not hours. Get real-time insights into who\'s present, absent, or late across every class.',
    image: '/prop.jpeg',
    overlay: <AttendanceOverlay />,
  },
  {
    counter: '3/4',
    title: 'Keep parents in the loop',
    description:
      'Give parents real-time visibility into their child\'s attendance, progress, and upcoming events through a dedicated parent portal.',
    image: '/prop.jpeg',
    overlay: <StudentOverlay />,
  },
  {
    counter: '4/4',
    title: 'One platform for everyone',
    description:
      'Manage parents, teachers, and students from a single admin dashboard. Assign roles, control access, and keep everyone connected — no extra tools needed.',
    image: '/prop.jpeg',
    overlay: <PlatformOverlay />,
  },
];

const FeatureCards = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const scrollableHeight = containerRef.current.offsetHeight - window.innerHeight;
      if (scrollableHeight <= 0) return;
      const progress = Math.min(Math.max(-rect.top / scrollableHeight, 0), 1);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getCardStyle = (index: number): React.CSSProperties => {
    const cardCount = cards.length;
    const transitionCount = cardCount - 1;
    const segmentSize = transitionCount > 0 ? 1 / transitionCount : 1;

    const cardVisibleAt = index * segmentSize;

    const leaveProgress = index < cardCount - 1
      ? Math.min(Math.max((scrollProgress - cardVisibleAt) / segmentSize, 0), 1)
      : 0;

    const enterProgress = index > 0
      ? Math.min(Math.max((scrollProgress - (cardVisibleAt - segmentSize)) / segmentSize, 0), 1)
      : 1;

    let scale = 1;
    let translateY = 0;
    let visibility: 'visible' | 'hidden' = 'visible';

    if (index > 0 && enterProgress <= 0) {
      visibility = 'hidden';
      translateY = 100;
      return {
        transform: `translateY(${translateY}%)`,
        zIndex: index + 1,
        position: 'absolute' as const,
        inset: 0,
        visibility,
      };
    } else if (index > 0 && enterProgress < 1) {
      translateY = 100 * (1 - enterProgress);
    } else {
      translateY = 0;
      if (leaveProgress > 0 && index < cardCount - 1) {
        scale = 1 - leaveProgress * 0.07;
      }
    }

    return {
      transform: `scale(${scale}) translateY(${translateY}%)`,
      zIndex: index + 1,
      position: 'absolute' as const,
      inset: 0,
      visibility,
    };
  };

  return (
    <section className="relative" style={{ backgroundColor: 'var(--bg-primary)' }}>
      {/* Title area */}
      <div className="max-w-[1250px] mx-auto px-5 ">
        <div className="max-w-[600px]">
        <h2
          className="text-[1.75rem] sm:text-[2.25rem] md:text-[2.75rem] font-bold leading-[1.1] tracking-[-0.02em] mb-4"
          style={{ color: 'var(--color-purple-800)' }}
        >
          Everything you need, nothing you don&apos;t.
        </h2>
        <p
          className="text-[15px] md:text-[17px] leading-[1.6]"
          style={{ color: 'var(--internal-color-accent-foreground)' }}
        >
          Refyne gives your team the tools to manage, track, and engage — without the complexity of enterprise software.
        </p>
        </div>
      </div>

      {/* Sticky card stack */}
      <div
        ref={containerRef}
        style={{ height: `${cards.length * 85}svh` }}
        className="relative"
      >
        <div className="sticky top-0 h-screen flex items-center justify-center px-3 sm:px-5 pt-6 sm:pt-8 md:pt-12">
          <div className="relative w-full max-w-[1250px]" style={{ height: 'min(560px, 80svh)' }}>
            {cards.map((card, index) => (
              <div
                key={index}
                style={getCardStyle(index)}
              >
                <div
                  className="flex flex-col md:flex-row rounded-2xl border overflow-hidden h-full"
                  style={{
                    backgroundColor: '#ffffff',
                    borderColor: 'rgba(0, 0, 0, 0.15)',
                    boxShadow: '0 4px 24px rgba(0, 0, 0, 0.06)',
                  }}
                >
                  {/* Text content */}
                  <div className="md:flex-1 flex flex-col justify-center px-4 py-4 sm:px-8 md:px-12 sm:py-6 md:py-10">
                    <div
                      className="inline-flex items-center px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-md text-[11px] sm:text-[12px] font-semibold mb-3 sm:mb-5 w-fit"
                      style={{
                        backgroundColor: 'var(--color-purple-100)',
                        color: 'var(--color-purple-600)',
                        border: '1px solid var(--color-purple-200)',
                      }}
                    >
                      {card.counter}
                    </div>
                    <h3
                      className="text-[1.1rem] sm:text-[1.5rem] md:text-[2rem] font-bold leading-[1.15] tracking-[-0.02em] mb-2 sm:mb-3 md:mb-4"
                      style={{ color: 'var(--color-purple-800)' }}
                    >
                      {card.title}
                    </h3>
                    <p
                      className="text-[12px] sm:text-[14px] md:text-[16px] leading-[1.5] sm:leading-[1.6] max-w-[420px]"
                      style={{ color: 'var(--internal-color-accent-foreground)' }}
                    >
                      {card.description}
                    </p>
                  </div>

                  {/* Image + Overlay */}
                  <div className="md:flex-1 relative overflow-hidden min-h-[220px] sm:min-h-[260px] md:min-h-0">
                    <img
                      src={card.image}
                      alt=""
                      className="w-full h-full object-cover"
                    />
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
