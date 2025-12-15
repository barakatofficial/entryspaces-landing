'use client';

import { useState } from 'react';

const Hero = () => {
  const [activeTab, setActiveTab] = useState('data');

  const tabs = [
    { id: 'data', label: 'Data', image: '/m-screenshot.png' },
    { id: 'attendance', label: 'Attendance', image: '/m-screenshot.png' },
    { id: 'reporting', label: 'Reporting', image: '/m-screenshot.png' },
    { id: 'communication', label: 'Communication', image: '/m-screenshot.png' }
  ];

  const currentImage = tabs.find(tab => tab.id === activeTab)?.image || '/m-screenshot.png';

  return (
    <section className="relative" style={{ backgroundColor: 'var(--bg-primary)' }}>
      {/* Top Content - Centered Container */}
      <div className="max-w-[900px] mx-auto px-6 md:px-12 lg:px-16 pt-28 md:pt-40 md:pb-15 pb-12">

        {/* Optional Eyebrow Text */}
        <div className="text-center mb-3 animate-fadeInUp" style={{ animationDelay: '0ms' }}>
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
        <h1 className="text-center text-[2.75rem] sm:text-[3rem] md:text-[3.5rem] font-semibold leading-[1.1] tracking-[-0.02em] mx-auto animate-fadeInUp" style={{
          color: 'var(--text-primary)',
          animationDelay: '100ms'
        }}>
          Simplifying<br />Madrasah Management.
        </h1>

        {/* Subheadline */}
        <p className="mt-4 max-w-md text-pretty text-center text-base md:text-lg lg:text-xl mx-auto animate-fadeInUp" style={{
          color: 'var(--internal-color-tertiary-foreground)',
          animationDelay: '200ms'
        }}>
          Madarisuna is the all-in-one CRM.
        </p>

        {/* CTA Buttons */}
        <div className="flex items-center justify-center gap-3 mt-6 animate-fadeInUp" style={{ animationDelay: '300ms' }}>
          {/* Primary CTA - Black Button */}
          <a href="https://app.madarisuna.com/signup" className="relative inline-flex cursor-pointer items-center justify-center text-nowrap border transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-lg active:scale-95 h-9 gap-x-1.5 rounded-[10px] px-3 text-sm max-lg:h-11.5 max-lg:gap-x-2 max-lg:rounded-xl max-lg:px-3.5 max-lg:text-base" style={{ backgroundColor: 'var(--button-primary)', color: 'var(--bg-primary)', borderColor: 'var(--button-primary)' }}>
            Start for free
          </a>

          {/* Secondary CTA - White Button with Border */}
          <button className="relative inline-flex cursor-pointer items-center justify-center text-nowrap border transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-md active:scale-95 h-9 gap-x-1.5 rounded-[10px] px-3 text-sm max-lg:h-11.5 max-lg:gap-x-2 max-lg:rounded-xl max-lg:px-3.5 max-lg:text-base max-md:hidden" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', borderColor: 'var(--border)' }}>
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
            <div className="grid grid-cols-2 gap-0 md:flex md:items-center md:justify-center md:gap-0 border md:border-0 md:rounded-none overflow-hidden" style={{
              borderColor: 'var(--internal-color-subtle-stroke)'
            }}>
              {tabs.map((tab, index) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className="flex h-16 w-full items-center justify-center px-4 font-medium text-[15px] leading-5 cursor-pointer hover:bg-opacity-80 transition-all duration-200 md:flex-1 md:max-w-[290px] md:border-t md:border-b md:border-l md:border-r"
                  style={{
                    backgroundColor: activeTab === tab.id
                      ? 'var(--internal-color-secondary-background)'
                      : 'var(--internal-color-primary-background)',
                    borderColor: 'var(--internal-color-subtle-stroke)',
                    borderRight: index % 2 === 0 && index < tabs.length - 1 ? '1px solid var(--internal-color-subtle-stroke)' : 'none',
                    borderBottom: index < 2 ? '1px solid var(--internal-color-subtle-stroke)' : 'none',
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

        {/* Product Screenshot with fade animation */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">
          <div className="relative w-full max-w-[570px] p-1 max-sm:pr-0 md:max-w-none mx-auto rounded-xl overflow-hidden" style={{
            maskImage: 'linear-gradient(to bottom, black, black 65%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black, black 65%, transparent 100%)',
            backgroundColor: 'var(--internal-color-surface-subtle)',
            border: '1px solid var(--internal-color-subtle-stroke)'
          }}>
              <img
                key={activeTab}
                src={currentImage}
                alt="Madarisuna Dashboard"
                className="w-full h-auto rounded-xl animate-fadeIn"
              />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
