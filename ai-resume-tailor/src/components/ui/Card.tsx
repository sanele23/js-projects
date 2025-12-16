import React from 'react';

type Props = { title?: string; children?: React.ReactNode; className?: string; };

export default function Card({ title, children, className = '' }: Props) {
  return (
    <div className={`bg-white dark:bg-[#1e293b] rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm transition-colors duration-300 ${className}`}>
      {title && <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">{title}</h3>}
      <div className="text-gray-700 dark:text-gray-300">
        {children}
      </div>
    </div>
  );
}


