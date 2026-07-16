'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Preloader from '@/components/Preloader';
import BackToTop from '@/components/BackToTop';

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isInView };
}

function AnimatedSection({ children, className = '', delay = 0, direction = 'up' }: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'scale';
}) {
  const { ref, isInView } = useInView(0.1);
  const transforms: Record<string, string> = {
    up: 'translateY(40px)',
    left: 'translateX(-50px)',
    right: 'translateX(50px)',
    scale: 'scale(0.95)',
  };
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? 'none' : transforms[direction],
        transition: `opacity 0.6s ease-out ${delay}ms, transform 0.6s ease-out ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

const categories = [
  { name: 'Development', roles: '1,250+', icon: '💻' },
  { name: 'Creative Design', roles: '850+', icon: '🎨' },
  { name: 'Digital Marketing', roles: '940+', icon: '📈' },
  { name: 'Data Science', roles: '620+', icon: '📊' },
  { name: 'Finance & Tax', roles: '480+', icon: '💰' },
  { name: 'Human Resource', roles: '320+', icon: '👥' },
  { name: 'Customer Support', roles: '510+', icon: '🎧' },
  { name: 'Health & Science', roles: '290+', icon: '🏥' },
];

const featuredJobs = [
  { company: 'Google', logo: 'G', title: 'Senior Android Developer', location: 'Mountain View', type: 'Full-time', salary: '$120K - $150K', color: 'bg-[#DC2626]' },
  { company: 'Slack', logo: 'S', title: 'Product Designer', location: 'San Francisco', type: 'Remote', salary: '$90K - $120K', color: 'bg-black' },
  { company: 'Meta', logo: 'M', title: 'Backend Engineer', location: 'Menlo Park', type: 'Full-time', salary: '$140K - $180K', color: 'bg-[#DC2626]' },
  { company: 'Apple', logo: 'A', title: 'UI/UX Researcher', location: 'Cupertino', type: 'Contract', salary: '$110K - $130K', color: 'bg-black' },
  { company: 'Netflix', logo: 'N', title: 'Content Strategist', location: 'Los Angeles', type: 'Full-time', salary: '$100K - $140K', color: 'bg-[#DC2626]' },
  { company: 'Amazon', logo: 'A', title: 'Cloud Architect', location: 'Seattle', type: 'Full-time', salary: '$150K - $200K', color: 'bg-black' },
];

const topJobs = [
  { company: 'Adobe', logo: 'A', title: 'Senior UI Designer', location: 'San Jose, CA', type: 'Full-time', salary: '$130K - $160K', color: 'bg-[#DC2626]' },
  { company: 'Microsoft', logo: 'M', title: 'Software Engineer II', location: 'Redmond, WA', type: 'Remote', salary: '$110K - $145K', color: 'bg-black' },
  { company: 'Oracle', logo: 'O', title: 'Database Administrator', location: 'Austin, TX', type: 'Full-time', salary: '$95K - $125K', color: 'bg-[#DC2626]' },
  { company: 'Figma', logo: 'F', title: 'Product Manager', location: 'San Francisco', type: 'Full-time', salary: '$140K - $180K', color: 'bg-black' },
];

const testimonials = [
  { name: 'Adam Smith', role: 'Co-Founder, TechFlow', text: "We filled a critical engineering role in days, not months. JobNestly made our hiring process clear and efficient." },
  { name: 'Robert Son', role: 'Product Manager', text: "The recommendations were relevant and timely. I quickly found roles that matched my background and goals." },
];

const blogPosts = [
  { title: '10 Resume Updates That Improve Interview Response Rates', category: 'CAREER', date: '15 APR', comments: 12, readTime: '5 Min Read' },
  { title: 'Remote Hiring in 2026: What U.S. Teams Need to Know', category: 'HIRING', date: '22 MAR', comments: 68, readTime: '6 Min Read' },
  { title: 'Top 5 Skills U.S. Employers Prioritize in Software Hiring', category: 'HIRING', date: '10 FEB', comments: 25, readTime: '4 Min Read' },
];

export default function Home2Page() {
  const [email, setEmail] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [homeDropdownOpen, setHomeDropdownOpen] = useState(false);
  const [mobileHomeOpen, setMobileHomeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <Preloader />
      {/* Top Bar */}
      <div className="bg-black text-white text-xs py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1">✉ hello@JobNestly.com</span>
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

      {/* Header - Bold Dark Style */}
      <header className="bg-[#0a0a0a] sticky top-0 z-50 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-11 h-11 bg-[#DC2626] rounded-xl flex items-center justify-center shadow-lg shadow-[#DC2626]/30">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </div>
              <span className="text-xl font-bold text-white tracking-tight">Job<span className="text-[#DC2626]">Nestly</span></span>
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              <div
                className="relative"
                onMouseEnter={() => setHomeDropdownOpen(true)}
                onMouseLeave={() => setHomeDropdownOpen(false)}
              >
                <button className="text-xs font-black uppercase tracking-widest text-white px-5 py-2.5 rounded-full bg-[#DC2626] flex items-center gap-1.5 transition-all hover:bg-[#B91C1C]">
                  Home
                  <svg className={`w-3.5 h-3.5 transition-transform ${homeDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                  </svg>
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
              <Link href="/about?theme=v2" className="text-xs font-black uppercase tracking-widest text-white/60 hover:text-white px-4 py-2.5 rounded-full hover:bg-white/5 transition-all">About</Link>
              <Link href="/services?theme=v2" className="text-xs font-black uppercase tracking-widest text-white/60 hover:text-white px-4 py-2.5 rounded-full hover:bg-white/5 transition-all">Services</Link>
              <Link href="/jobs?theme=v2" className="text-xs font-black uppercase tracking-widest text-white/60 hover:text-white px-4 py-2.5 rounded-full hover:bg-white/5 transition-all">Jobs</Link>
              <Link href="/insights?theme=v2" className="text-xs font-black uppercase tracking-widest text-white/60 hover:text-white px-4 py-2.5 rounded-full hover:bg-white/5 transition-all">Insights</Link>
              <Link href="/contact?theme=v2" className="text-xs font-black uppercase tracking-widest text-white/60 hover:text-white px-4 py-2.5 rounded-full hover:bg-white/5 transition-all">Contact</Link>
            </nav>

            <div className="flex items-center gap-4">
              <Link href="/register?theme=v2" className="hidden md:inline-flex text-xs font-black uppercase tracking-widest text-white/60 hover:text-white px-4 py-2.5 rounded-full hover:bg-white/5 transition-all">Register</Link>
              <Link href="/post-job?theme=v2" className="bg-[#DC2626] text-white px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest hover:bg-[#B91C1C] transition-all shadow-lg shadow-[#DC2626]/30 hover:shadow-[#DC2626]/50">
                Post a Job
              </Link>
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden text-white/80 hover:text-white p-2 rounded-lg hover:bg-white/5 transition-all">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0a0a0a] border-t border-white/5 py-4 px-4">
            <nav className="flex flex-col gap-1">
              <div>
                <button
                  onClick={() => setMobileHomeOpen(!mobileHomeOpen)}
                  className="text-xs font-black uppercase tracking-widest text-white flex items-center gap-1.5 w-full px-4 py-3 rounded-full bg-[#DC2626] transition-all"
                >
                  Home
                  <svg className={`w-3.5 h-3.5 transition-transform ${mobileHomeOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {mobileHomeOpen && (
                  <div className="ml-4 mt-1 flex flex-col gap-1 border-l-2 border-[#DC2626]/30 pl-3">
                    <Link href="/" className="text-sm text-white/60 hover:text-white py-2">Home (Default)</Link>
                    <Link href="/home-2" className="text-sm text-[#DC2626] font-semibold py-2">Home Version 02</Link>
                    <Link href="/home-3" className="text-sm text-white/60 hover:text-white py-2">Home Version 03</Link>
                  </div>
                )}
              </div>
              <Link href="/about?theme=v2" className="text-sm font-semibold text-white/70 hover:text-white px-4 py-3 rounded-lg hover:bg-white/5 transition-all">About</Link>
              <Link href="/services?theme=v2" className="text-sm font-semibold text-white/70 hover:text-white px-4 py-3 rounded-lg hover:bg-white/5 transition-all">Services</Link>
              <Link href="/jobs?theme=v2" className="text-sm font-semibold text-white/70 hover:text-white px-4 py-3 rounded-lg hover:bg-white/5 transition-all">Jobs</Link>
              <Link href="/insights?theme=v2" className="text-sm font-semibold text-white/70 hover:text-white px-4 py-3 rounded-lg hover:bg-white/5 transition-all">Insights</Link>
              <Link href="/contact?theme=v2" className="text-sm font-semibold text-white/70 hover:text-white px-4 py-3 rounded-lg hover:bg-white/5 transition-all">Contact</Link>
              <Link href="/register?theme=v2" className="text-sm font-semibold text-white/70 hover:text-white px-4 py-3 rounded-lg hover:bg-white/5 transition-all">Register</Link>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-black overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10"></div>
        <Image
          src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&h=600&fit=crop"
          alt="Professional at work"
          fill
          className="object-cover object-center opacity-40"
          priority
        />
        <div className="max-w-7xl mx-auto px-4 relative z-20 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block bg-[#DC2626] text-white text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider">Now Hiring</span>
              <h1 className="text-5xl md:text-7xl font-bold text-white mt-6 mb-6 leading-tight">
                Get Hired <span className="text-[#DC2626]">Faster</span> Than Ever
              </h1>
              <p className="text-gray-300 text-lg mb-8 max-w-lg leading-relaxed">
                Your next opportunity is one search away. Browse 12,000+ verified jobs from top U.S. employers and apply in seconds.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mb-10">
                <Link href="/jobs?theme=v2" className="bg-[#DC2626] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#B91C1C] transition-colors text-center text-lg">
                  Browse All Jobs
                </Link>
                <Link href="/post-job?theme=v2" className="border-2 border-white/30 text-white px-8 py-4 rounded-lg font-semibold hover:border-white/60 transition-colors text-center text-lg">
                  Post a Job Free
                </Link>
              </div>
              <div className="flex items-center gap-6">
                <div className="flex -space-x-3">
                  <div className="w-10 h-10 rounded-full bg-[#DC2626] border-2 border-black flex items-center justify-center text-white text-xs font-bold">A</div>
                  <div className="w-10 h-10 rounded-full bg-white border-2 border-black flex items-center justify-center text-black text-xs font-bold">B</div>
                  <div className="w-10 h-10 rounded-full bg-gray-600 border-2 border-black flex items-center justify-center text-white text-xs font-bold">C</div>
                  <div className="w-10 h-10 rounded-full bg-[#EF4444] border-2 border-black flex items-center justify-center text-white text-xs font-bold">+</div>
                </div>
                <div>
                  <p className="text-white font-semibold">4,500+ People Applied</p>
                  <p className="text-gray-400 text-sm">This week across all categories</p>
                </div>
              </div>
            </div>
            <div className="relative hidden lg:flex justify-end">
              <div className="relative w-[420px] h-[500px]">
                <Image
                  src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&h=600&fit=crop"
                  alt="Professional candidate"
                  fill
                  className="object-cover rounded-3xl"
                  priority
                />
                <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-2xl">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-[#DC2626] rounded-full flex items-center justify-center text-white">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <div>
                      <p className="font-bold text-[#111827]">Application Sent!</p>
                      <p className="text-sm text-gray-500">Google · Senior Dev</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -top-4 -right-4 bg-black text-white rounded-2xl p-4 shadow-2xl">
                  <div className="text-2xl font-bold">12K+</div>
                  <div className="text-xs text-gray-400">Open Positions</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-[#111111]">
        <div className="max-w-7xl mx-auto px-4">
          <AnimatedSection>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
              <div>
                <span className="bg-[#DC2626]/20 text-[#DC2626] text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider">
                  Browse by Category
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-white mt-4">
                  Explore <span className="text-[#DC2626]">Job Categories</span>
                </h2>
              </div>
              <Link href="/jobs?theme=v2" className="text-[#DC2626] font-semibold hover:underline mt-4 md:mt-0 flex items-center gap-1">
                View All Jobs <span>→</span>
              </Link>
            </div>
          </AnimatedSection>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((cat, i) => (
              <AnimatedSection key={i} delay={i * 80}>
                <Link href="/jobs?theme=v2" className="block bg-black border border-white/10 rounded-xl p-6 hover:border-[#DC2626]/40 hover:bg-[#DC2626]/5 transition-all group">
                  <div className="text-3xl mb-4">{cat.icon}</div>
                  <h3 className="font-bold text-white mb-1 group-hover:text-[#DC2626] transition-colors">{cat.name}</h3>
                  <p className="text-sm text-gray-500">{cat.roles} Open Roles</p>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <AnimatedSection>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
              <div>
                <span className="bg-[#DC2626]/20 text-[#DC2626] text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider">
                  Hot Right Now
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-white mt-4">
                  Featured <span className="text-[#DC2626]">Openings</span>
                </h2>
              </div>
              <Link href="/jobs?theme=v2" className="text-[#DC2626] font-semibold hover:underline mt-4 md:mt-0 flex items-center gap-1">
                See All Jobs <span>→</span>
              </Link>
            </div>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredJobs.map((job, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <Link href="/jobs/job-detail" className="block bg-[#111111] border border-white/10 rounded-xl p-6 hover:border-[#DC2626]/30 hover:bg-[#DC2626]/5 transition-all group">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 ${job.color} rounded-xl flex items-center justify-center text-white font-bold text-lg`}>
                        {job.logo}
                      </div>
                      <div>
                        <h3 className="font-bold text-white group-hover:text-[#DC2626] transition-colors">{job.title}</h3>
                        <p className="text-sm text-gray-500">{job.company}</p>
                      </div>
                    </div>
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${job.type === 'Remote' ? 'bg-green-500/10 text-green-400' : 'bg-white/10 text-gray-300'}`}>
                      {job.type}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <span>📍 {job.location}</span>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-white/5">
                    <span className="text-[#EF4444] font-bold">{job.salary}</span>
                    <span className="text-sm text-[#DC2626] font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      Apply Now →
                    </span>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-[#111111]">
        <div className="max-w-7xl mx-auto px-4">
          <AnimatedSection>
            <div className="text-center mb-12">
              <span className="bg-[#DC2626]/20 text-[#DC2626] text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider">
                Why JobNestly
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mt-3">
                Built for <span className="text-[#DC2626]">Speed & Trust</span>
              </h2>
              <p className="text-gray-400 mt-3 max-w-lg mx-auto">Everything you need to find or fill a role — faster than traditional hiring.</p>
            </div>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Verified Employers', desc: 'Every company is background-checked before posting.', icon: '🛡️', num: '01' },
              { title: 'AI Match Scoring', desc: 'See how well you fit each role before you apply.', icon: '🎯', num: '02' },
              { title: 'Instant Apply', desc: 'One-click applications with your saved profile.', icon: '⚡', num: '03' },
              { title: 'Salary Insights', desc: 'Transparent pay data for every listed position.', icon: '💰', num: '04' },
            ].map((item, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <div className="bg-black border border-white/10 rounded-xl p-6 hover:border-[#DC2626]/30 transition-colors group">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[#DC2626]/30 text-xs font-bold">{item.num}</span>
                    <span className="text-2xl">{item.icon}</span>
                  </div>
                  <h3 className="text-white font-bold mb-2 group-hover:text-[#DC2626] transition-colors">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Top Openings Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <AnimatedSection>
            <div className="text-center mb-12">
              <span className="bg-[#DC2626]/20 text-[#DC2626] text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider">
                Fresh Picks
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mt-4">
                Today's Top <span className="text-[#DC2626]">Openings</span>
              </h2>
              <p className="text-gray-400 mt-2">Hand-selected roles with strong growth potential.</p>
            </div>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {topJobs.map((job, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <Link href="/jobs/job-detail" className="flex items-center justify-between bg-[#111111] border border-white/10 rounded-xl p-5 hover:border-[#DC2626]/30 transition-all group">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 ${job.color} rounded-xl flex items-center justify-center text-white font-bold text-lg flex-shrink-0`}>
                      {job.logo}
                    </div>
                    <div>
                      <h3 className="font-bold text-white group-hover:text-[#DC2626] transition-colors">{job.title}</h3>
                      <p className="text-sm text-gray-500">{job.company} · {job.location}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-[#EF4444] font-bold hidden sm:block">{job.salary}</span>
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${job.type === 'Remote' ? 'bg-green-500/10 text-green-400' : 'bg-white/10 text-gray-300'}`}>
                      {job.type}
                    </span>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-black border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '12K+', label: 'Active Job Listings' },
              { value: '450+', label: 'Verified Employers' },
              { value: '98%', label: 'Placement Rate' },
              { value: '24h', label: 'Avg. Response Time' },
            ].map((stat, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</div>
                  <div className="text-sm text-gray-500 uppercase tracking-wider">{stat.label}</div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="bg-[#DC2626]/20 text-[#DC2626] text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider">
                Simple Pricing
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mt-4">
                Post Jobs at <span className="text-[#DC2626]">Zero Hassle</span>
              </h2>
              <p className="text-gray-400 mt-3 max-w-lg mx-auto">Transparent pricing for employers. No hidden fees. Cancel anytime.</p>
            </div>
          </AnimatedSection>
          {/* Pricing Table */}
          <AnimatedSection delay={100}>
            <div className="bg-[#111111] rounded-2xl border border-white/10 overflow-hidden">
              {/* Table Header */}
              <div className="grid grid-cols-4 gap-0 border-b border-white/10">
                <div className="p-6">
                  <span className="text-gray-500 text-sm">Compare Plans</span>
                </div>
                {['Starter', 'Growth', 'Enterprise'].map((name, i) => (
                  <div key={i} className={`p-6 text-center ${i === 1 ? 'bg-[#DC2626]/10 border-x border-[#DC2626]/20' : ''}`}>
                    {i === 1 && <span className="inline-block bg-[#DC2626] text-white text-[10px] font-bold px-2 py-0.5 rounded-full mb-2 uppercase">Most Popular</span>}
                    <h3 className="text-white font-bold text-lg">{name}</h3>
                    <div className="mt-2">
                      <span className="text-3xl font-bold text-white">${[29, 79, 199][i]}</span>
                      <span className="text-gray-500 text-sm">/mo</span>
                    </div>
                  </div>
                ))}
              </div>
              {/* Table Rows */}
              {[
                { label: 'Job Posts per Month', values: ['3', '15', 'Unlimited'] },
                { label: 'Featured Listing', values: ['—', '✓', '✓'] },
                { label: 'Candidate Search', values: ['Basic', 'Advanced', 'Full Access'] },
                { label: 'Analytics Dashboard', values: ['—', '✓', '✓'] },
                { label: 'Priority Support', values: ['—', '—', '✓'] },
                { label: 'API Access', values: ['—', '—', '✓'] },
                { label: 'Team Members', values: ['1', '5', 'Unlimited'] },
              ].map((row, i) => (
                <div key={i} className={`grid grid-cols-4 gap-0 ${i < 6 ? 'border-b border-white/5' : ''}`}>
                  <div className="p-5 text-gray-400 text-sm flex items-center">{row.label}</div>
                  {row.values.map((val, j) => (
                    <div key={j} className={`p-5 text-center flex items-center justify-center ${j === 1 ? 'bg-[#DC2626]/5 border-x border-[#DC2626]/10' : ''}`}>
                      {val === '✓' ? (
                        <svg className="w-5 h-5 text-[#DC2626]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                      ) : val === '—' ? (
                        <span className="text-gray-600">—</span>
                      ) : (
                        <span className="text-white font-medium text-sm">{val}</span>
                      )}
                    </div>
                  ))}
                </div>
              ))}
              {/* CTA Row */}
              <div className="grid grid-cols-4 gap-0 border-t border-white/10">
                <div className="p-6"></div>
                {[29, 79, 199].map((price, i) => (
                  <div key={i} className={`p-6 text-center ${i === 1 ? 'bg-[#DC2626]/10 border-x border-[#DC2626]/20' : ''}`}>
                    <button className={`w-full py-3 rounded-lg font-semibold transition-colors ${i === 1 ? 'bg-[#DC2626] text-white hover:bg-[#B91C1C]' : 'bg-white/10 text-white hover:bg-white/20'}`}>
                      Get Started
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="bg-[#DC2626]/20 text-[#DC2626] text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider">
                Success Stories
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mt-4">
                Hear From <span className="text-[#DC2626]">Our Users</span>
              </h2>
            </div>
          </AnimatedSection>
          {/* Large Featured Testimonial */}
          <AnimatedSection delay={100}>
            <div className="bg-[#111111] border border-white/10 rounded-2xl p-8 md:p-12 mb-8">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 bg-[#DC2626] rounded-2xl flex items-center justify-center text-white text-2xl font-bold">AS</div>
                </div>
                <div>
                  <svg className="w-10 h-10 text-[#DC2626]/30 mb-4" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" /></svg>
                  <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-6">
                    We filled a critical engineering role in days, not months. JobNestly made our hiring process clear and efficient. The quality of candidates was outstanding — we found our Senior Android Developer within the first week.
                  </p>
                  <div className="flex items-center gap-4">
                    <div>
                      <p className="text-white font-bold">Adam Smith</p>
                      <p className="text-gray-500 text-sm">Co-Founder, TechFlow</p>
                    </div>
                    <div className="ml-auto flex gap-1">
                      {[1,2,3,4,5].map(s => (
                        <svg key={s} className="w-5 h-5 text-[#DC2626]" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
          {/* Smaller Testimonials Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <AnimatedSection key={i} delay={200 + i * 100}>
                <div className="bg-[#111111] border border-white/10 rounded-2xl p-6 hover:border-[#DC2626]/20 transition-colors">
                  <p className="text-gray-400 italic mb-5 leading-relaxed">&ldquo;{t.text}&rdquo;</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white text-sm font-bold">
                      {t.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-white text-sm font-semibold">{t.name}</p>
                      <p className="text-gray-500 text-xs">{t.role}</p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-20 bg-[#111111]">
        <div className="max-w-7xl mx-auto px-4">
          <AnimatedSection>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
              <div>
                <span className="bg-[#DC2626]/20 text-[#DC2626] text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider">
                  Career Insights
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-white mt-4">
                  Latest from <span className="text-[#DC2626]">Our Blog</span>
                </h2>
              </div>
              <Link href="/insights?theme=v2" className="text-[#DC2626] font-semibold hover:underline mt-4 md:mt-0 flex items-center gap-1">
                View All Articles <span>→</span>
              </Link>
            </div>
          </AnimatedSection>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Featured Post */}
            <AnimatedSection delay={100} className="lg:col-span-3">
              <Link href="/insights/insight-detail" className="block group">
                <div className="bg-black border border-white/10 rounded-2xl overflow-hidden hover:border-[#DC2626]/30 transition-colors">
                  <div className="h-64 bg-gradient-to-br from-[#DC2626]/20 to-black flex items-center justify-center">
                    <span className="text-[#DC2626] text-6xl font-bold opacity-20">01</span>
                  </div>
                  <div className="p-8">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="bg-[#DC2626]/20 text-[#DC2626] text-xs font-semibold px-3 py-1 rounded-full">CAREER</span>
                      <span className="text-gray-500 text-xs">15 APR · 5 Min Read</span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#DC2626] transition-colors">10 Resume Updates That Improve Interview Response Rates</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">Small changes to your resume can dramatically increase callbacks. Here are the exact tweaks hiring managers look for in 2026.</p>
                  </div>
                </div>
              </Link>
            </AnimatedSection>
            {/* Sidebar Posts */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              {blogPosts.slice(1).map((post, i) => (
                <AnimatedSection key={i} delay={200 + i * 100}>
                  <Link href="/insights/insight-detail" className="block group">
                    <div className="bg-black border border-white/10 rounded-xl p-5 hover:border-[#DC2626]/30 transition-colors flex gap-4">
                      <div className="w-16 h-16 bg-[#DC2626]/10 rounded-lg flex items-center justify-center text-[#DC2626] font-bold text-lg flex-shrink-0">
                        0{i + 2}
                      </div>
                      <div>
                        <span className="text-[#DC2626] text-[10px] font-semibold uppercase">{post.category}</span>
                        <h4 className="text-white font-semibold text-sm mt-1 mb-2 group-hover:text-[#DC2626] transition-colors line-clamp-2">{post.title}</h4>
                        <span className="text-gray-500 text-xs">{post.date} · {post.readTime}</span>
                      </div>
                    </div>
                  </Link>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-[#111111]">
        <div className="max-w-7xl mx-auto px-4">
          <AnimatedSection>
            <div className="text-center mb-12">
              <span className="bg-[#DC2626]/20 text-[#DC2626] text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider">
                Get In Touch
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mt-4">
                Ready to <span className="text-[#DC2626]">Start Hiring?</span>
              </h2>
              <p className="text-gray-400 mt-3 max-w-lg mx-auto">Tell us about your hiring needs and we'll get back to you within 24 hours.</p>
            </div>
          </AnimatedSection>
          {/* Contact Info Cards */}
          <AnimatedSection delay={100}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {[
                { icon: '📞', title: 'Call Us', detail: '+1 (800) 555-0199', sub: 'Mon - Fri, 9am - 6pm EST' },
                { icon: '✉', title: 'Email Us', detail: 'hello@JobNestly.com', sub: 'We reply within 24 hours' },
                { icon: '📍', title: 'Visit Us', detail: '3860 Commercial St, New York', sub: 'Walk-ins welcome' },
              ].map((item, i) => (
                <div key={i} className="bg-black border border-white/10 rounded-xl p-6 text-center hover:border-[#DC2626]/30 transition-colors">
                  <div className="w-14 h-14 bg-[#DC2626]/10 rounded-full flex items-center justify-center text-2xl mx-auto mb-4">{item.icon}</div>
                  <h3 className="text-white font-bold mb-1">{item.title}</h3>
                  <p className="text-[#EF4444] font-semibold text-sm">{item.detail}</p>
                  <p className="text-gray-500 text-xs mt-1">{item.sub}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>
          {/* Contact Form */}
          <AnimatedSection delay={200}>
            <div className="bg-black border border-white/10 rounded-2xl p-8 md:p-12 max-w-3xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="text-gray-400 text-sm mb-2 block">Full Name</label>
                  <input type="text" placeholder="John Doe" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[#DC2626] focus:ring-1 focus:ring-[#DC2626] transition-all" />
                </div>
                <div>
                  <label className="text-gray-400 text-sm mb-2 block">Email Address</label>
                  <input type="email" placeholder="john@company.com" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[#DC2626] focus:ring-1 focus:ring-[#DC2626] transition-all" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="text-gray-400 text-sm mb-2 block">Company Name</label>
                  <input type="text" placeholder="Acme Inc." className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[#DC2626] focus:ring-1 focus:ring-[#DC2626] transition-all" />
                </div>
                <div>
                  <label className="text-gray-400 text-sm mb-2 block">Hiring Need</label>
                  <select className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-gray-400 text-sm focus:outline-none focus:border-[#DC2626] focus:ring-1 focus:ring-[#DC2626] transition-all">
                    <option>Post a Single Job</option>
                    <option> bulk Hiring (5+)</option>
                    <option>Enterprise Plan</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
              <div className="mb-6">
                <label className="text-gray-400 text-sm mb-2 block">Message</label>
                <textarea placeholder="Tell us about the role you're looking to fill..." rows={4} className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[#DC2626] focus:ring-1 focus:ring-[#DC2626] transition-all resize-none"></textarea>
              </div>
              <button className="w-full bg-[#DC2626] text-white py-4 rounded-lg font-semibold hover:bg-[#B91C1C] transition-colors text-lg">
                Send Message →
              </button>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[black] text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 bg-gradient-to-br from-[#DC2626] to-[#EF4444] rounded-xl flex items-center justify-center shadow-lg shadow-[#DC2626]/20">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                  </svg>
                </div>
                <span className="text-xl font-bold tracking-tight">Job<span className="text-[#EF4444]">Nestly</span></span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
                Connecting top talent with trusted employers across the United States. Your career journey starts here.
              </p>
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-5 border border-white/10">
                <div className="flex items-center gap-2 mb-3">
                  <svg className="w-5 h-5 text-[#EF4444]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="text-sm font-semibold">Stay Updated</span>
                </div>
                <p className="text-gray-400 text-xs mb-3">Get the latest job alerts and career tips.</p>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 px-4 py-2.5 rounded-xl bg-white/10 border border-white/10 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-[#DC2626] focus:ring-1 focus:ring-[#DC2626] transition-all"
                  />
                  <button className="bg-gradient-to-r from-[#DC2626] to-[#EF4444] text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:from-[#B91C1C] hover:to-[#EF4444] transition-all shadow-lg shadow-[#DC2626]/25 hover:shadow-[#DC2626]/40">
                    Join
                  </button>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                {['f', '𝕏', 'in', '✉'].map((icon, i) => (
                  <span key={i} className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-gray-400 hover:bg-[#DC2626] hover:text-white transition-all duration-300 border border-white/5 hover:border-[#DC2626] cursor-pointer">
                    {icon}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-5 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#DC2626] rounded-full"></span>
                For Candidates
              </h4>
              <ul className="space-y-3">
                {['Browse Jobs', 'Dashboard', 'Job Alerts', 'Saved Jobs', 'Applied Jobs'].map((item) => (
                  <li key={item}>
                    <Link href="/jobs?theme=v2" className="text-gray-400 text-sm hover:text-white transition-all duration-200">{item}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-5 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#DC2626] rounded-full"></span>
                For Employers
              </h4>
              <ul className="space-y-3">
                {['Post a Job', 'Pricing', 'Employer Dashboard', 'Talent Search', 'Resources'].map((item) => (
                  <li key={item}>
                    <Link href="/post-job?theme=v2" className="text-gray-400 text-sm hover:text-white transition-all duration-200">{item}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-5 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#DC2626] rounded-full"></span>
                Company
              </h4>
              <ul className="space-y-3">
                {['About Us', 'Contact', 'Blog', 'Privacy Policy', 'Terms of Service'].map((item) => (
                  <li key={item}>
                    <Link href="/about?theme=v2" className="text-gray-400 text-sm hover:text-white transition-all duration-200">{item}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-gray-400">&copy; 2026 JobNestly. All rights reserved.</div>
            <div className="flex gap-6 text-sm text-gray-400">
              <Link href="/privacy?theme=v2" className="hover:text-white">Privacy</Link>
              <Link href="/terms?theme=v2" className="hover:text-white">Terms & Condition</Link>
            </div>
          </div>
        </div>
      </footer>
      <BackToTop />
    </div>
  );
}
