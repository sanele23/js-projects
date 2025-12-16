import React from 'react';
import MobileNav, { NavLink } from './MobileNav';
import ThemeToggle from '@/components/ui/ThemeToggle';
import Button from '../ui/Button';

export default function Header() {
  const links: NavLink[] = [
    { label: 'Dashboard', href: '#' },
    { label: 'Jobs', href: '#' },
    { label: 'Analytics', href: '#' },
  ];

  return (
    <header className="bg-white dark:bg-[#0f172a] border-b border-gray-200 dark:border-gray-700 relative z-50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Left side: Logo + App Name */}
        
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="Logo" className="w-10 h-10 rounded-full object-cover overflow-hidden" />
          <span className="text-xl font-medium text-gray-900 dark:text-gray-100">BYU–Pathway</span>
        </div>

        {/* Right side: Desktop Nav + Theme Toggle + Mobile Nav */}
        <div className="flex items-center gap-4">
          {/* Desktop nav */}
          <nav
            className="hidden md:flex items-center gap-6 text-gray-700 dark:text-gray-200"
            aria-label="Main navigation"
          >
            {links.map((l, i) => (
              <a key={i} href={l.href} className="hover:underline">
                {l.label}
              </a>
            ))}
            <Button variant='secondary'>Logout</Button>
          </nav>

          {/* Theme toggle */}
          <ThemeToggle />

          {/* Mobile nav */}
          <MobileNav links={links} className="ml-2" />
        </div>
      </div>
    </header>
  );
}




