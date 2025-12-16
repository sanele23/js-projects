import React from 'react';

type Props = { value: number; label?: string; };

export default function UsageBar({ value, label }: Props) {
  const safe = Math.max(0, Math.min(100, value));
  return (
    <div className='w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden'>
      <div role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={safe}
        className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
        <div className="h-3 rounded-full" style={{ width: `${safe}%`, background: 'linear-gradient(90deg,#2563EB,#60A5FA)' }} />
      </div>
      {label && <p className="mt-3 text-sm text-gray-600">{label}</p>}
    </div>
  );
}
