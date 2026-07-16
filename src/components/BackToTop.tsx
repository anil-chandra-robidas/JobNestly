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

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [color, setColor] = useState('#5B4FD6');

  useEffect(() => {
    setColor(themeColors[getTheme()] || '#5B4FD6');
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-6 right-6 z-50 w-12 h-12 text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
      style={{ backgroundColor: color, opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(16px)', pointerEvents: visible ? 'auto' : 'none' }}
      aria-label="Back to top"
    >
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
      </svg>
    </button>
  );
}
