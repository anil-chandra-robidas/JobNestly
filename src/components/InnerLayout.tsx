'use client';

import Link from 'next/link';
import { useState } from 'react';
import Preloader from './Preloader';
import BackToTop from './BackToTop';

type Theme = 'v1' | 'v2' | 'v3';

const themes: Record<Theme, {
  primary: string; primaryHover: string; primaryLight: string; accent: string;
  headerBg: string; headerText: string; topBarBg: string; logoText: string;
  heroGradient: string; heroText: string; heroSubtext: string; heroBreadcrumb: string;
  footerBg: string; footerGradient: string; footerAccent: string;
  btnBg: string; btnHover: string; navHover: string;
  bodyBg: string; cardBorder: string;
}> = {
  v1: {
    primary: '#5B4FD6', primaryHover: '#4A3FC5', primaryLight: '#5B4FD6',
    accent: '#10B981', headerBg: 'bg-white', headerText: 'text-gray-600',
    topBarBg: 'bg-[#5B4FD6]', logoText: 'text-[#5B4FD6]',
    heroGradient: 'from-purple-50 via-white to-green-50', heroText: 'text-[#1a1a2e]',
    heroSubtext: 'text-gray-600', heroBreadcrumb: 'text-[#5B4FD6]',
    footerBg: 'bg-gradient-to-b from-[#0f172a] to-[#0a0f1a]',
    footerGradient: 'from-[#5B4FD6] to-[#7C6FE0]', footerAccent: '#8B7FF0',
    btnBg: 'bg-[#5B4FD6]', btnHover: 'hover:bg-[#4A3FC5]',
    navHover: 'hover:text-[#5B4FD6]', bodyBg: 'bg-white', cardBorder: 'border-gray-100',
  },
  v2: {
    primary: '#DC2626', primaryHover: '#B91C1C', primaryLight: '#DC2626',
    accent: '#EF4444', headerBg: 'bg-black', headerText: 'text-white/80',
    topBarBg: 'bg-black', logoText: 'text-[#DC2626]',
    heroGradient: 'from-black via-gray-900 to-black', heroText: 'text-white',
    heroSubtext: 'text-gray-400', heroBreadcrumb: 'text-[#DC2626]',
    footerBg: 'bg-black', footerGradient: 'from-[#DC2626] to-[#EF4444]', footerAccent: '#EF4444',
    btnBg: 'bg-[#DC2626]', btnHover: 'hover:bg-[#B91C1C]',
    navHover: 'hover:text-white', bodyBg: 'bg-white', cardBorder: 'border-gray-100',
  },
  v3: {
    primary: '#7C3AED', primaryHover: '#6D28D9', primaryLight: '#7C3AED',
    accent: '#EAB308', headerBg: 'bg-white', headerText: 'text-gray-600',
    topBarBg: 'bg-[#7C3AED]', logoText: 'text-[#7C3AED]',
    heroGradient: 'from-purple-50 via-white to-yellow-50', heroText: 'text-[#1a1a2e]',
    heroSubtext: 'text-gray-600', heroBreadcrumb: 'text-[#7C3AED]',
    footerBg: 'bg-[#1a1a2e]', footerGradient: 'from-[#7C3AED] to-[#6D28D9]', footerAccent: '#EAB308',
    btnBg: 'bg-[#7C3AED]', btnHover: 'hover:bg-[#6D28D9]',
    navHover: 'hover:text-[#7C3AED]', bodyBg: 'bg-white', cardBorder: 'border-gray-100',
  },
};

function getTheme(): Theme {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const t = params.get('theme');
    if (t === 'v2' || t === 'v3') return t;
  }
  return 'v1';
}

export default function InnerLayout({ children, title, subtitle, theme: themeProp }: { children: React.ReactNode; title: string; subtitle?: string; theme?: Theme }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileHomeOpen, setMobileHomeOpen] = useState(false);
  const [homeDropdownOpen, setHomeDropdownOpen] = useState(false);
  const theme = themeProp || 'v1';
  const t = themes[theme];

  const withTheme = (path: string) => `${path}?theme=${theme}`;

  return (
    <div className={`min-h-screen ${t.bodyBg}`}>
      <Preloader />

      {/* === V2: Bold Dark Header === */}
      {theme === 'v2' && (
        <>
          <div className="bg-[#0a0a0a] text-white text-xs py-2 hidden md:block">
            <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
              <div className="flex items-center gap-6">
                <span className="flex items-center gap-1">✉ hello@jobnestly.com</span>
                <span className="flex items-center gap-1">📞 +1 (800) 555-0199</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="cursor-pointer hover:text-gray-300">f</span>
                <span className="cursor-pointer hover:text-gray-300">𝕏</span>
                <span className="cursor-pointer hover:text-gray-300">in</span>
                <span className="cursor-pointer hover:text-gray-300">✉</span>
              </div>
            </div>
          </div>
          <header className="bg-[#0a0a0a] sticky top-0 z-50 border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4">
              <div className="flex items-center justify-between h-20">
                <Link href={withTheme('/')} className="flex items-center gap-3">
                  <div className="w-11 h-11 bg-[#DC2626] rounded-xl flex items-center justify-center shadow-lg shadow-[#DC2626]/30">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
                  </div>
                  <span className="text-xl font-bold text-white tracking-tight">Job<span className="text-[#DC2626]">Nestly</span></span>
                </Link>
                <nav className="hidden lg:flex items-center gap-1">
                  <div className="relative" onMouseEnter={() => setHomeDropdownOpen(true)} onMouseLeave={() => setHomeDropdownOpen(false)}>
                    <button className="text-sm font-semibold text-white/90 hover:text-white px-4 py-2 rounded-lg hover:bg-white/5 flex items-center gap-1 transition-all">
                      Home
                      <svg className={`w-4 h-4 transition-transform ${homeDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                    </button>
                    {homeDropdownOpen && (
                      <div className="absolute top-full left-0 pt-3 z-50">
                        <div className="bg-[#1a1a1a] rounded-xl shadow-2xl border border-white/10 py-2 min-w-[180px]">
                          <Link href="/" className="block px-4 py-2.5 text-sm text-white/70 hover:bg-white/5 hover:text-white transition-colors">Home (Default)</Link>
                          <Link href="/home-2" className="block px-4 py-2.5 text-sm text-[#DC2626] font-semibold bg-[#DC2626]/10">Home Version 02</Link>
                          <Link href="/home-3" className="block px-4 py-2.5 text-sm text-white/70 hover:bg-white/5 hover:text-white transition-colors">Home Version 03</Link>
                        </div>
                      </div>
                    )}
                  </div>
                  <Link href={withTheme('/about')} className="text-sm font-semibold text-white/70 hover:text-white px-4 py-2 rounded-lg hover:bg-white/5 transition-all">About</Link>
                  <Link href={withTheme('/services')} className="text-sm font-semibold text-white/70 hover:text-white px-4 py-2 rounded-lg hover:bg-white/5 transition-all">Services</Link>
                  <Link href={withTheme('/jobs')} className="text-sm font-semibold text-white/70 hover:text-white px-4 py-2 rounded-lg hover:bg-white/5 transition-all">Jobs</Link>
                  <Link href={withTheme('/insights')} className="text-sm font-semibold text-white/70 hover:text-white px-4 py-2 rounded-lg hover:bg-white/5 transition-all">Insights</Link>
                  <Link href={withTheme('/contact')} className="text-sm font-semibold text-white/70 hover:text-white px-4 py-2 rounded-lg hover:bg-white/5 transition-all">Contact</Link>
                </nav>
                <div className="flex items-center gap-3">
                  <Link href={withTheme('/register')} className="hidden md:inline-flex text-sm font-semibold text-white/70 hover:text-white px-4 py-2 rounded-lg hover:bg-white/5 transition-all">Register</Link>
                  <Link href={withTheme('/post-job')} className="bg-[#DC2626] text-white px-6 py-2.5 rounded-lg text-sm font-bold hover:bg-[#B91C1C] transition-all shadow-lg shadow-[#DC2626]/20">Post a Job</Link>
                  <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden text-white/80 hover:text-white p-2 rounded-lg hover:bg-white/5 transition-all">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                  </button>
                </div>
              </div>
            </div>
            {mobileMenuOpen && (
              <div className="lg:hidden bg-[#0a0a0a] border-t border-white/5 py-4 px-4">
                <nav className="flex flex-col gap-1">
                  <div>
                    <button onClick={() => setMobileHomeOpen(!mobileHomeOpen)} className="text-sm font-semibold text-white flex items-center gap-1 w-full px-4 py-3 rounded-lg hover:bg-white/5 transition-all">
                      Home
                      <svg className={`w-4 h-4 transition-transform ${mobileHomeOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                    </button>
                    {mobileHomeOpen && (
                      <div className="ml-4 mt-1 flex flex-col gap-1 border-l-2 border-[#DC2626]/30 pl-3">
                        <Link href="/" className="text-sm text-white/60 hover:text-white py-2">Home (Default)</Link>
                        <Link href="/home-2" className="text-sm text-[#DC2626] font-semibold py-2">Home Version 02</Link>
                        <Link href="/home-3" className="text-sm text-white/60 hover:text-white py-2">Home Version 03</Link>
                      </div>
                    )}
                  </div>
                  <Link href={withTheme('/about')} className="text-sm font-semibold text-white/70 hover:text-white px-4 py-3 rounded-lg hover:bg-white/5 transition-all">About</Link>
                  <Link href={withTheme('/services')} className="text-sm font-semibold text-white/70 hover:text-white px-4 py-3 rounded-lg hover:bg-white/5 transition-all">Services</Link>
                  <Link href={withTheme('/jobs')} className="text-sm font-semibold text-white/70 hover:text-white px-4 py-3 rounded-lg hover:bg-white/5 transition-all">Jobs</Link>
                  <Link href={withTheme('/insights')} className="text-sm font-semibold text-white/70 hover:text-white px-4 py-3 rounded-lg hover:bg-white/5 transition-all">Insights</Link>
                  <Link href={withTheme('/contact')} className="text-sm font-semibold text-white/70 hover:text-white px-4 py-3 rounded-lg hover:bg-white/5 transition-all">Contact</Link>
                </nav>
              </div>
            )}
          </header>
        </>
      )}

      {/* === V3: Floating Glass Header === */}
      {theme === 'v3' && (
        <>
          <header className="absolute top-0 left-0 right-0 z-50 pt-4">
            <div className="max-w-7xl mx-auto px-4">
              <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-white/20 px-6 py-3 flex items-center justify-between">
                <Link href={withTheme('/')} className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-[#7C3AED] rounded-xl flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
                  </div>
                  <span className="text-xl font-bold text-[#1a1a2e]">Job<span className="text-[#7C3AED]">Nestly</span></span>
                </Link>
                <nav className="hidden lg:flex items-center gap-1">
                  <div className="relative" onMouseEnter={() => setHomeDropdownOpen(true)} onMouseLeave={() => setHomeDropdownOpen(false)}>
                    <button className="text-sm font-semibold text-gray-700 hover:text-[#7C3AED] px-4 py-2 rounded-xl hover:bg-[#7C3AED]/5 flex items-center gap-1 transition-all">
                      Home
                      <svg className={`w-4 h-4 transition-transform ${homeDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                    </button>
                    {homeDropdownOpen && (
                      <div className="absolute top-full left-0 pt-3 z-50">
                        <div className="bg-white rounded-xl shadow-2xl border border-gray-100 py-2 min-w-[180px]">
                          <Link href="/" className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-purple-50 hover:text-[#7C3AED] transition-colors">Home (Default)</Link>
                          <Link href="/home-2" className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-purple-50 hover:text-[#7C3AED] transition-colors">Home Version 02</Link>
                          <Link href="/home-3" className="block px-4 py-2.5 text-sm text-[#7C3AED] font-semibold bg-purple-50">Home Version 03</Link>
                        </div>
                      </div>
                    )}
                  </div>
                  <Link href={withTheme('/jobs')} className="text-sm font-semibold text-gray-700 hover:text-[#7C3AED] px-4 py-2 rounded-xl hover:bg-[#7C3AED]/5 transition-all">Find Jobs</Link>
                  <Link href={withTheme('/services')} className="text-sm font-semibold text-gray-700 hover:text-[#7C3AED] px-4 py-2 rounded-xl hover:bg-[#7C3AED]/5 transition-all">Services</Link>
                  <Link href={withTheme('/about')} className="text-sm font-semibold text-gray-700 hover:text-[#7C3AED] px-4 py-2 rounded-xl hover:bg-[#7C3AED]/5 transition-all">About</Link>
                  <Link href={withTheme('/insights')} className="text-sm font-semibold text-gray-700 hover:text-[#7C3AED] px-4 py-2 rounded-xl hover:bg-[#7C3AED]/5 transition-all">Blog</Link>
                  <Link href={withTheme('/contact')} className="text-sm font-semibold text-gray-700 hover:text-[#7C3AED] px-4 py-2 rounded-xl hover:bg-[#7C3AED]/5 transition-all">Contact</Link>
                </nav>
                <div className="flex items-center gap-3">
                  <Link href={withTheme('/register')} className="hidden md:inline-flex text-sm font-semibold text-gray-700 hover:text-[#7C3AED] px-4 py-2 rounded-xl hover:bg-[#7C3AED]/5 transition-all">Login</Link>
                  <Link href={withTheme('/post-job')} className="bg-[#7C3AED] text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-[#6D28D9] transition-all shadow-lg shadow-[#7C3AED]/20">Become a Seller</Link>
                  <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden text-gray-700 p-2 rounded-xl hover:bg-[#7C3AED]/5 transition-all">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                  </button>
                </div>
              </div>
            </div>
            {mobileMenuOpen && (
              <div className="lg:hidden bg-white/95 backdrop-blur-md mx-4 mt-2 rounded-2xl shadow-xl border border-gray-100 py-4 px-4">
                <nav className="flex flex-col gap-1">
                  <div>
                    <button onClick={() => setMobileHomeOpen(!mobileHomeOpen)} className="text-sm font-semibold text-[#7C3AED] flex items-center gap-1 w-full px-4 py-3 rounded-xl hover:bg-[#7C3AED]/5 transition-all">
                      Home
                      <svg className={`w-4 h-4 transition-transform ${mobileHomeOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                    </button>
                    {mobileHomeOpen && (
                      <div className="ml-4 mt-1 flex flex-col gap-1 border-l-2 border-[#7C3AED]/20 pl-3">
                        <Link href="/" className="text-sm text-gray-600 hover:text-[#7C3AED] py-2">Home (Default)</Link>
                        <Link href="/home-2" className="text-sm text-gray-600 hover:text-[#7C3AED] py-2">Home Version 02</Link>
                        <Link href="/home-3" className="text-sm text-[#7C3AED] font-semibold py-2">Home Version 03</Link>
                      </div>
                    )}
                  </div>
                  <Link href={withTheme('/jobs')} className="text-sm font-semibold text-gray-700 hover:text-[#7C3AED] px-4 py-3 rounded-xl hover:bg-[#7C3AED]/5 transition-all">Find Jobs</Link>
                  <Link href={withTheme('/services')} className="text-sm font-semibold text-gray-700 hover:text-[#7C3AED] px-4 py-3 rounded-xl hover:bg-[#7C3AED]/5 transition-all">Services</Link>
                  <Link href={withTheme('/about')} className="text-sm font-semibold text-gray-700 hover:text-[#7C3AED] px-4 py-3 rounded-xl hover:bg-[#7C3AED]/5 transition-all">About</Link>
                  <Link href={withTheme('/insights')} className="text-sm font-semibold text-gray-700 hover:text-[#7C3AED] px-4 py-3 rounded-xl hover:bg-[#7C3AED]/5 transition-all">Blog</Link>
                  <Link href={withTheme('/contact')} className="text-sm font-semibold text-gray-700 hover:text-[#7C3AED] px-4 py-3 rounded-xl hover:bg-[#7C3AED]/5 transition-all">Contact</Link>
                </nav>
              </div>
            )}
          </header>
        </>
      )}

      {/* === V1: Classic White Header === */}
      {theme === 'v1' && (
        <>
          <div className="bg-[#5B4FD6] text-white text-xs py-2 hidden md:block">
            <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
              <div className="flex items-center gap-6">
                <span className="flex items-center gap-1">✉ hello@jobnestly.com</span>
                <span className="flex items-center gap-1">📞 +1 (800) 555-0199</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="cursor-pointer hover:text-gray-200">f</span>
                <span className="cursor-pointer hover:text-gray-200">𝕏</span>
                <span className="cursor-pointer hover:text-gray-200">in</span>
                <span className="cursor-pointer hover:text-gray-200">✉</span>
              </div>
            </div>
          </div>
          <header className="bg-white shadow-sm sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4">
              <div className="flex items-center justify-between h-20">
                <Link href={withTheme('/')} className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-[#5B4FD6] rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
                  </div>
                  <span className="text-xl font-bold text-[#1a1a2e]">Job<span className="text-[#5B4FD6]">Nestly</span></span>
                </Link>
                <nav className="hidden lg:flex items-center gap-8">
                  <div className="relative" onMouseEnter={() => setHomeDropdownOpen(true)} onMouseLeave={() => setHomeDropdownOpen(false)}>
                    <button className="text-sm font-medium text-gray-600 hover:text-[#5B4FD6] flex items-center gap-1">
                      Home
                      <svg className={`w-4 h-4 transition-transform ${homeDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                    </button>
                    {homeDropdownOpen && (
                      <div className="absolute top-full left-0 pt-3 z-50">
                        <div className="w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-2">
                          <Link href="/" className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-[#5B4FD6] transition-colors">Home (Default)</Link>
                          <Link href="/home-2" className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-[#DC2626] transition-colors">Home Version 02</Link>
                          <Link href="/home-3" className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-[#7C3AED] transition-colors">Home Version 03</Link>
                        </div>
                      </div>
                    )}
                  </div>
                  <Link href={withTheme('/about')} className="text-sm font-medium text-gray-600 hover:text-[#5B4FD6]">About</Link>
                  <Link href={withTheme('/services')} className="text-sm font-medium text-gray-600 hover:text-[#5B4FD6]">Services</Link>
                  <Link href={withTheme('/jobs')} className="text-sm font-medium text-gray-600 hover:text-[#5B4FD6]">Jobs</Link>
                  <Link href={withTheme('/insights')} className="text-sm font-medium text-gray-600 hover:text-[#5B4FD6]">Insights</Link>
                  <Link href={withTheme('/contact')} className="text-sm font-medium text-gray-600 hover:text-[#5B4FD6]">Contact</Link>
                </nav>
                <div className="flex items-center gap-4">
                  <Link href={withTheme('/register')} className="hidden md:inline-flex text-sm font-medium text-gray-600 hover:text-[#5B4FD6]">Register</Link>
                  <Link href={withTheme('/post-job')} className="bg-[#5B4FD6] text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-[#4A3FC5] transition-colors">Post a Job</Link>
                  <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden text-gray-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                  </button>
                </div>
              </div>
            </div>
            {mobileMenuOpen && (
              <div className="lg:hidden bg-white border-t border-gray-100 py-4 px-4">
                <nav className="flex flex-col gap-3">
                  <div>
                    <button onClick={() => setMobileHomeOpen(!homeDropdownOpen)} className="text-sm font-medium text-gray-600 flex items-center gap-1 w-full text-left">
                      Home
                      <svg className={`w-4 h-4 transition-transform ${homeDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                    </button>
                    {homeDropdownOpen && (
                      <div className="ml-4 mt-2 flex flex-col gap-2 border-l-2 border-[#5B4FD6]/20 pl-3">
                        <Link href="/" className="text-sm text-gray-600 hover:text-[#5B4FD6]">Home (Default)</Link>
                        <Link href="/home-2" className="text-sm text-gray-600 hover:text-[#5B4FD6]">Home Version 02</Link>
                        <Link href="/home-3" className="text-sm text-gray-600 hover:text-[#5B4FD6]">Home Version 03</Link>
                      </div>
                    )}
                  </div>
                  <Link href={withTheme('/about')} className="text-sm font-medium text-gray-600">About</Link>
                  <Link href={withTheme('/services')} className="text-sm font-medium text-gray-600">Services</Link>
                  <Link href={withTheme('/jobs')} className="text-sm font-medium text-gray-600">Jobs</Link>
                  <Link href={withTheme('/insights')} className="text-sm font-medium text-gray-600">Insights</Link>
                  <Link href={withTheme('/contact')} className="text-sm font-medium text-gray-600">Contact</Link>
                  <Link href={withTheme('/register')} className="text-sm font-medium text-gray-600">Register</Link>
                </nav>
              </div>
            )}
          </header>
        </>
      )}

      {/* Page Hero */}
      {theme === 'v3' ? (
        <section className="relative py-28 pt-36 overflow-hidden">
          <div className="absolute inset-0">
            <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1600&h=400&fit=crop" alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#7C3AED]/90 via-[#6D28D9]/80 to-[#5B21B6]/70" />
          </div>
          <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
            {title && <h1 className="text-4xl md:text-5xl font-bold text-white">{title}</h1>}
            {subtitle && <p className="text-white/70 mt-4 max-w-2xl mx-auto">{subtitle}</p>}
            <div className="flex items-center justify-center gap-2 mt-6 text-sm">
              <Link href={withTheme('/')} className="text-white/60 hover:text-white transition-colors">Home</Link>
              <span className="text-white/40">/</span>
              <span className="text-[#EAB308]">{title}</span>
            </div>
          </div>
        </section>
      ) : theme === 'v2' ? (
        <section className="relative py-28 pt-36 overflow-hidden">
          <div className="absolute inset-0">
            <img src="https://images.unsplash.com/photo-1497215842964-222b430dc094?w=1600&h=400&fit=crop" alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/70 to-[#DC2626]/60" />
          </div>
          <div className="max-w-7xl mx-auto px-4 relative z-10">
            {title && <h1 className="text-4xl md:text-5xl font-bold text-white">{title}</h1>}
            {subtitle && <p className="text-white/60 mt-4 max-w-2xl">{subtitle}</p>}
            <div className="flex items-center gap-2 mt-6 text-sm">
              <Link href={withTheme('/')} className="text-white/50 hover:text-white transition-colors">Home</Link>
              <span className="text-white/30">/</span>
              <span className="text-[#DC2626] font-semibold">{title}</span>
            </div>
          </div>
        </section>
      ) : (
        <section className="relative py-20 bg-gradient-to-br from-purple-50 via-white to-green-50 overflow-hidden">
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-[#5B4FD6]/5 rounded-full -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-56 h-56 bg-[#10B981]/5 rounded-full translate-y-1/2 -translate-x-1/4" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#5B4FD6]/[0.02] rounded-full" />

          <div className="max-w-7xl mx-auto px-4 text-left relative z-10">
            {title && (
              <h1 className="text-4xl md:text-5xl font-bold text-[#1a1a2e] mb-3">
                {title}
              </h1>
            )}
            {subtitle && (
              <p className="text-gray-500 mt-3 max-w-2xl text-base">
                {subtitle}
              </p>
            )}
            {/* Styled breadcrumb */}
            <div className="flex items-center gap-2 mt-8">
              <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100">
                <Link href={withTheme('/')} className="text-gray-400 hover:text-[#5B4FD6] transition-colors text-sm font-medium">
                  <span className="flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
                    Home
                  </span>
                </Link>
                <svg className="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                <span className="text-[#5B4FD6] font-semibold text-sm">{title}</span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Content */}
      <main>{children}</main>

      {/* Footer */}
      <footer className={`${t.footerBg} text-white`}>
        <div className="max-w-7xl mx-auto px-4 pt-16 pb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            {/* Brand */}
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3 mb-5">
                <div className={`w-11 h-11 bg-gradient-to-br ${t.footerGradient} rounded-xl flex items-center justify-center shadow-lg`}>
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                  </svg>
                </div>
                <span className="text-xl font-bold tracking-tight">Job<span className={t.footerAccent ? `text-[${t.footerAccent}]` : 'text-[#8B7FF0]'}>Nestly</span></span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed max-w-sm mb-6">
                Connecting top talent with trusted employers across the United States. Your career journey starts here.
              </p>
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-5 border border-white/10 mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="text-sm font-semibold">Stay Updated</span>
                </div>
                <p className="text-gray-400 text-xs mb-3">Get the latest job alerts and career tips.</p>
                <div className="flex gap-2">
                  <input type="email" placeholder="Enter your email" className="flex-1 px-4 py-2.5 rounded-xl bg-white/10 border border-white/10 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-white/30 transition-all" />
                  <button className={`${t.btnBg} text-white px-5 py-2.5 rounded-xl text-sm font-semibold ${t.btnHover} transition-all`}>Join</button>
                </div>
              </div>
              <div className="flex gap-3">
                {['f', '𝕏', 'in', '✉'].map((icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-gray-400 hover:bg-white/20 hover:text-white transition-all border border-white/5">{icon}</a>
                ))}
              </div>
            </div>

            {/* For Candidates */}
            <div className="lg:col-span-2">
              <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-5 flex items-center gap-2">
                <span className={`w-1.5 h-1.5 rounded-full`} style={{ backgroundColor: t.primary }}></span>
                For Candidates
              </h4>
              <ul className="space-y-3">
                {['Browse Jobs', 'Dashboard', 'Job Alerts', 'Saved Jobs', 'Applied Jobs'].map((label) => (
                  <li key={label}>
                    <Link href={withTheme('/jobs')} className="text-gray-400 text-sm hover:text-white hover:pl-1 transition-all duration-200 flex items-center gap-2">
                      <svg className="w-3 h-3" style={{ color: t.primary }} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* For Employers */}
            <div className="lg:col-span-2">
              <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-5 flex items-center gap-2">
                <span className={`w-1.5 h-1.5 rounded-full`} style={{ backgroundColor: t.primary }}></span>
                For Employers
              </h4>
              <ul className="space-y-3">
                {['Post a Job', 'Browse Candidates', 'Employer Dashboard', 'Solutions', 'Pricing Plans'].map((label) => (
                  <li key={label}>
                    <Link href={withTheme('/post-job')} className="text-gray-400 text-sm hover:text-white hover:pl-1 transition-all duration-200 flex items-center gap-2">
                      <svg className="w-3 h-3" style={{ color: t.primary }} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="lg:col-span-4">
              <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-5 flex items-center gap-2">
                <span className={`w-1.5 h-1.5 rounded-full`} style={{ backgroundColor: t.primary }}></span>
                Contact & Support
              </h4>
              <div className="space-y-3 mb-6">
                <a href="tel:+18005550199" className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/5 hover:border-white/20 transition-all group">
                  <div className={`w-12 h-12 bg-gradient-to-br ${t.footerGradient} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider font-medium">Call Us</div>
                    <div className="text-sm font-bold text-white group-hover:text-gray-300 transition-colors">+1 (800) 555-0199</div>
                  </div>
                </a>
                <a href="mailto:support@jobnestly.com" className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/5 hover:border-white/20 transition-all group">
                  <div className={`w-12 h-12 bg-gradient-to-br ${t.footerGradient} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider font-medium">Email Us</div>
                    <div className="text-sm font-bold text-white group-hover:text-gray-300 transition-colors">support@jobnestly.com</div>
                  </div>
                </a>
              </div>
              <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                <div className="flex items-center gap-2 mb-3">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">Business Hours</span>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-gray-400">Mon - Fri</span><span className="text-white font-medium">9:00 AM - 6:00 PM</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Saturday</span><span className="text-white font-medium">10:00 AM - 4:00 PM</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Sunday</span><span className="text-red-400 font-medium">Closed</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-gray-500">© 2026 JobNestly. All rights reserved.</div>
            <div className="flex gap-6 text-sm">
              <Link href={withTheme('/privacy')} className="text-gray-500 hover:text-white transition-colors">Privacy Policy</Link>
              <Link href={withTheme('/terms')} className="text-gray-500 hover:text-white transition-colors">Terms & Conditions</Link>
              <Link href={withTheme('/contact')} className="text-gray-500 hover:text-white transition-colors">Support</Link>
            </div>
          </div>
        </div>
      </footer>
      <BackToTop />
    </div>
  );
}
