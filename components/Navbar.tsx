'use client';

import { useState } from 'react';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Features', href: '#features' },
    { name: 'Customers', href: '#customers' },
    { name: 'Pricing', href: '#pricing' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50" style={{ backgroundColor: 'var(--bg-primary)', borderBottom: '1px solid var(--border)' }}>
      <div className="w-full px-5">
        <div className="relative flex items-center justify-between h-16 md:h-18">
          {/* Logo - Left */}
          <a href="/" className="flex items-center gap-2 flex-shrink-0 rounded-lg">
            <img src="/refyne-final-v1-bg.png" alt="Refyne Logo" className="h-8 w-8 rounded-md" />
            <span className="text-2xl font-semibold" style={{ color: 'var(--color-purple-600)' }}>REFYNE</span>
          </a>

          {/* Navigation Links - Centered */}
          <div className="hidden lg:flex items-center gap-6 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[15px] font-medium transition-colors duration-200"
                style={{ color: 'var(--text-primary)' }}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right Side CTAs - Desktop */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="https://app.refyne.so/login"
              className="text-[15px] font-medium transition-colors duration-200"
              style={{ color: 'var(--text-primary)' }}
            >
              Sign in
            </a>
            <a
              href="https://app.refyne.so/signup"
              className="flip-btn px-6 py-2 text-[14px] font-semibold rounded-xl transition-shadow duration-300 hover:shadow-lg active:scale-[0.97]"
              style={{ backgroundColor: 'var(--button-primary)', color: 'var(--bg-primary)' }}
            >
              <span className="flip-btn-inner">
                <span className="flip-btn-text">Get Started</span>
                <span className="flip-btn-text">Get Started</span>
              </span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg transition-colors duration-200"
              style={{ color: 'var(--text-primary)' }}
              aria-label="Toggle menu"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {mobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-300 ease-in-out overflow-hidden ${
          mobileMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}
        style={{ backgroundColor: 'var(--bg-primary)', borderTop: '1px solid var(--border)' }}
      >
        <div className="px-6 py-6 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="block px-4 py-3 text-base font-medium rounded-lg transition-colors duration-200"
              style={{ color: 'var(--text-primary)' }}
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}

          <div className="pt-4 space-y-3">
            <a
              href="https://app.refyne.so/login"
              className="block w-full px-4 py-3 text-center text-[15px] font-medium rounded-lg transition-all duration-200"
              style={{ color: 'var(--text-primary)', backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border)' }}
              onClick={() => setMobileMenuOpen(false)}
            >
              Sign in
            </a>
            <a
              href="https://app.refyne.so/signup"
              className="flip-btn block w-full px-4 py-3 text-center text-[15px] font-medium rounded-lg transition-shadow duration-200"
              style={{ backgroundColor: 'var(--button-primary)', color: 'var(--bg-primary)' }}
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="flip-btn-inner">
                <span className="flip-btn-text">Get Started</span>
                <span className="flip-btn-text">Get Started</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
