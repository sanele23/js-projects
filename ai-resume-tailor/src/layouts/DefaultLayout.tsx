import React from 'react';
import Header from '../components/header/Header';

export default function DefaultLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#111827] transition-colors duration-300">
      <Header />
      <main className="max-w-7xl mx-auto p-6 text-gray-900 dark:text-gray-100 transition-colors duration-300">
        {children}
      </main>
    </div>

  );
}