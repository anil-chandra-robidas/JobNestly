'use client';

import { useState, useEffect } from 'react';

export default function PopupModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const hasSeenPopup = sessionStorage.getItem('jobnestly-popup-seen');
    if (!hasSeenPopup) {
      const timer = setTimeout(() => setIsOpen(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const close = () => {
    setIsOpen(false);
    sessionStorage.setItem('jobnestly-popup-seen', 'true');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9998] flex items-center justify-center p-4" onClick={close}>
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fadeIn" />

      {/* Modal */}
      <div
        className="relative bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden animate-scaleIn"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={close}
          className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Top banner */}
        <div className="relative h-48 bg-gradient-to-br from-[#5B4FD6] via-[#7C6FE0] to-[#10B981] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white rounded-full" />
            <div className="absolute -bottom-10 -left-10 w-56 h-56 bg-white rounded-full" />
          </div>
          <div className="relative text-center text-white z-10">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold">Welcome to JobNestly</h2>
            <p className="text-white/80 text-sm mt-1">Your dream career starts here</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="text-center mb-6">
            <span className="inline-block bg-[#5B4FD6]/10 text-[#5B4FD6] text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider mb-4">
              Limited Time Offer
            </span>
            <h3 className="text-xl font-bold text-[#1a1a2e] mb-2">
              Get <span className="text-[#5B4FD6]">50% OFF</span> Your First Job Post
            </h3>
            <p className="text-gray-500 text-sm">
              Join 12,000+ employers who hire smarter with JobNestly. Post your first job today at half the price.
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {[
              { icon: '✓', label: 'Verified Talent' },
              { icon: '⚡', label: 'Fast Hiring' },
              { icon: '🔒', label: 'Secure' },
            ].map((item, i) => (
              <div key={i} className="bg-gray-50 rounded-xl p-3 text-center">
                <div className="text-lg mb-1">{item.icon}</div>
                <div className="text-xs font-semibold text-gray-700">{item.label}</div>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col gap-3">
            <button
              onClick={close}
              className="w-full bg-[#5B4FD6] text-white py-3.5 rounded-xl font-bold hover:bg-[#4A3FC5] transition-colors shadow-lg shadow-[#5B4FD6]/25"
            >
              Claim Offer →
            </button>
            <button
              onClick={close}
              className="w-full text-gray-400 text-sm py-2 hover:text-gray-600 transition-colors"
            >
              No thanks, maybe later
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        .animate-scaleIn {
          animation: scaleIn 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
      `}</style>
    </div>
  );
}
