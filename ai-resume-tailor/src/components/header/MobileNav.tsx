// src/components/header/MobileNav.tsx
import React, { useState } from 'react';

export type NavLink = { label: string; href: string; onClick?: () => void };

type Props = {
  links: NavLink[];            // links to render in the mobile menu
  className?: string;
  onClose?: () => void;        // optional callback when menu closes
};

export default function MobileNav({ links, className = '', onClose }: Props) {
  const [open, setOpen] = useState(false);

  const close = () => {
    setOpen(false);
    onClose?.();
  };

  return (
    <div className={className}>
      {/* Button */}
      <button
        onClick={() => setOpen((s) => !s)}
        className="md:hidden p-2 text-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-500 transition"
        aria-label="Toggle menu"
        aria-expanded={open}
      >
        <div className="relative w-6 h-6" aria-hidden>
          <span
            className={`absolute block h-0.5 w-6 bg-current transform transition duration-300 ease-in-out ${
              open ? 'rotate-45 translate-y-2.5' : '-translate-y-1.5'
            }`}
          />
          <span
            className={`absolute block h-0.5 w-6 bg-current transition-all duration-300 ease-in-out ${
              open ? 'opacity-0' : 'opacity-100'
            }`}
          />
          <span
            className={`absolute block h-0.5 w-6 bg-current transform transition duration-300 ease-in-out ${
              open ? '-rotate-45 -translate-y-2.5' : 'translate-y-1.5'
            }`}
          />
        </div>
      </button>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm md:hidden z-40"
          onClick={close}
          aria-hidden
        />
      )}

      {/* Panel */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-white border-t overflow-hidden transform transition-all duration-300 ease-in-out z-50 ${
          open ? 'max-h-64 opacity-100 translate-y-0' : 'max-h-0 opacity-0 -translate-y-4'
        }`}
        role="dialog"
        aria-modal={open}
      >
        <div className="px-6 py-4 space-y-3 text-gray-700">
          {links.map((l, i) => (
            <a
              key={i}
              href={l.href}
              onClick={() => {
                l.onClick?.();
                close();
              }}
              className="block hover:underline"
            >
              {l.label}
            </a>
          ))}

          <button
            onClick={close}
            className="mt-3 w-full text-left px-4 py-2 border rounded-md text-gray-700 bg-white hover:bg-gray-50"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
