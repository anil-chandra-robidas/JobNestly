'use client';

import { useState, useEffect } from 'react';

const themeColors: Record<string, string> = {
  v1: '#5B4FD6',
  v2: '#DC2626',
  v3: '#7C3AED',
};

function getTheme(): string {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    return params.get('theme') || 'v1';
  }
  return 'v1';
}

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const [color, setColor] = useState('#5B4FD6');

  useEffect(() => {
    setColor(themeColors[getTheme()] || '#5B4FD6');
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-white flex items-center justify-center transition-opacity duration-500">
      <div className="flex flex-col items-center gap-4">
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 border-4 border-gray-200 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-t-transparent rounded-full animate-spin" style={{ borderColor: `${color} transparent transparent transparent` }}></div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: color }}>
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
          </div>
          <span className="text-xl font-bold text-[#1a1a2e]">Job<span style={{ color }}>Nestly</span></span>
        </div>
      </div>
    </div>
  );
}
