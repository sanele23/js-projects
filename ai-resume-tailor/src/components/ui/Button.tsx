import React from 'react';
import clsx from 'clsx';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  className?: string;
}

/**
 * Reusable Button with sensible defaults for brand styling.
 * - primary: filled brand button (gold)
 * - secondary: neutral button (card background)
 * - ghost: minimal, transparent
 */

export default function Button({ variant = 'primary', className = '', children, ...props }: ButtonProps) {
  const base =
    'inline-flex items-center justify-center rounded-full font-semibold transition-all duration-150 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2';
  const size = 'px-5 py-2.5 text-sm';

  const variants: Record<ButtonVariant, string> = {
    primary:
      'bg-yellow-500 text-white rounded-full hover:bg-yellow-600 active:scale-[0.98] shadow-md focus:ring-brand-300',
    secondary:
      'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700',
    ghost: 'bg-transparent text-gray-700 hover:text-gray-900 dark:text-gray-200',
  };

  return (
    <button className={clsx(base, size, variants[variant], className)} {...props}>
      {children}
    </button>
  );
}