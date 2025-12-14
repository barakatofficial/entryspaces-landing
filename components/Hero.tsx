'use client';

import { useState } from 'react';

const Hero = () => {
  const [activeTab, setActiveTab] = useState('data');

  const tabs = [
    { id: 'data', label: 'Data' },
    { id: 'attendance', label: 'Attendance' },
    { id: 'reporting', label: 'Reporting' },
    { id: 'communication', label: 'Communication' }
  ];

  return (
    <section className="relative" style={{ backgroundColor: 'var(--bg-primary)' }}>
      {/* Top Content - Centered Container */}
      <div className="max-w-[900px] mx-auto px-6 md:px-12 lg:px-16 pt-28 md:pt-40 md:pb-15 pb-12">

        {/* Optional Eyebrow Text */}
        <div className="text-center mb-3">
          <a href="#" className="relative inline-flex items-center gap-x-1 py-[5px] pr-[7px] pl-[11px] font-medium text-[13px] leading-[18px] transition-colors duration-300 ease-in-out hover:bg-[#FBFBFC]" style={{
            backgroundColor: 'var(--color-white-100)',
            color: 'var(--internal-color-secondary-foreground)',
            borderRadius: '13px'
          }}>
            <span className="text-balance">Trusted by madrasahs across the UK</span>
            <svg width="14" height="14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="m5.5 4 3 3-3 3" stroke="#23252A" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round"></path>
            </svg>
          </a>
        </div>

        {/* Main Headline */}
        <h1 className="text-center text-[3.5rem] font-semibold leading-[1.1] tracking-[-0.02em] mx-auto" style={{ color: 'var(--text-primary)' }}>
          Simplifying<br />Madrasah Management.
        </h1>

        {/* Subheadline */}
        <p className="mt-4 max-w-md text-pretty text-center text-lg md:text-xl mx-auto" style={{ color: 'var(--internal-color-tertiary-foreground)' }}>
          Madarisuna is the all-in-one CRM.
        </p>

        {/* CTA Buttons */}
        <div className="flex items-center justify-center gap-3 mt-6">
          {/* Primary CTA - Black Button */}
          <button className="relative inline-flex cursor-pointer items-center justify-center text-nowrap border transition-colors duration-400 ease-in-out hover:duration-150 active:duration-50 h-9 gap-x-1.5 rounded-[10px] px-3 text-sm max-lg:h-11.5 max-lg:gap-x-2 max-lg:rounded-xl max-lg:px-3.5 max-lg:text-base" style={{ backgroundColor: 'var(--button-primary)', color: 'var(--bg-primary)', borderColor: 'var(--button-primary)' }}>
            Start for free
          </button>

          {/* Secondary CTA - White Button with Border */}
          <button className="relative inline-flex cursor-pointer items-center justify-center text-nowrap border transition-colors duration-400 ease-in-out hover:duration-150 active:duration-50 h-9 gap-x-1.5 rounded-[10px] px-3 text-sm max-lg:h-11.5 max-lg:gap-x-2 max-lg:rounded-xl max-lg:px-3.5 max-lg:text-base max-md:hidden" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', borderColor: 'var(--border)' }}>
            Talk to Sales
          </button>
        </div>
      </div>

      {/* Tab Navigation & Screenshot Section - Full Width Background */}
      <div className="relative w-full pb-24 border-t border-b z-10" style={{
        borderColor: 'var(--internal-color-subtle-stroke)',
        backgroundImage: 'linear-gradient(to bottom in oklab, #FDFDFD, var(--color-white-100))'
      }}>

        {/* Tab Navigation */}
        <div className="w-full px-4 md:px-0 mb-12">
          <div className="max-w-[1600px] mx-auto">
            <div className="grid grid-cols-2 gap-3 md:flex md:items-center md:justify-center md:gap-0">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className="flex h-16 w-full items-center justify-center border border-t-0 px-4 font-medium text-[15px] leading-5 cursor-pointer hover:text-secondary-foreground transition-colors duration-150 ease-out rounded-md md:rounded-none md:flex-1 md:max-w-[290px]"
                  style={{
                    backgroundColor: activeTab === tab.id
                      ? 'var(--internal-color-secondary-background)'
                      : 'var(--internal-color-primary-background)',
                    borderColor: 'var(--internal-color-subtle-stroke)',
                    color: activeTab === tab.id
                      ? 'var(--internal-color-secondary-foreground)'
                      : 'var(--internal-color-accent-foreground)'
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Product Screenshot */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">
          <div className="relative w-full max-w-[570px] p-1 max-sm:pr-0 md:max-w-none mx-auto rounded-xl" style={{
            maskImage: 'linear-gradient(to bottom, black, black 65%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black, black 65%, transparent 100%)',
            backgroundColor: 'var(--internal-color-surface-subtle)',
            border: '1px solid var(--internal-color-subtle-stroke)'
          }}>
              <img
                src="/m-screenshot.png"
                alt="Madarisuna Dashboard"
                className="w-full h-auto rounded-xl"
              />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
