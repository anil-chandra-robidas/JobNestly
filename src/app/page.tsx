'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Preloader from '@/components/Preloader';
import BackToTop from '@/components/BackToTop';

// Animation Hook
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

// Animation Wrapper Component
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
  { company: 'Google', logo: 'G', title: 'Senior Android Developer', location: 'Mountain View', type: 'Full-time', salary: '$120K - $150K', color: 'bg-red-500' },
  { company: 'Slack', logo: 'S', title: 'Product Designer', location: 'San Francisco', type: 'Remote', salary: '$90K - $120K', color: 'bg-purple-500' },
  { company: 'Meta', logo: 'M', title: 'Backend Engineer', location: 'Menlo Park', type: 'Full-time', salary: '$140K - $180K', color: 'bg-blue-500' },
  { company: 'Apple', logo: 'A', title: 'UI/UX Researcher', location: 'Cupertino', type: 'Contract', salary: '$110K - $130K', color: 'bg-gray-800' },
];

const topJobs = [
  { company: 'Adobe', logo: 'A', title: 'Senior UI Designer', location: 'San Jose, CA', type: 'Full-time', salary: '$130K - $160K', color: 'bg-red-600' },
  { company: 'Microsoft', logo: 'M', title: 'Software Engineer II', location: 'Redmond, WA', type: 'Remote', salary: '$110K - $145K', color: 'bg-green-600' },
  { company: 'Oracle', logo: 'O', title: 'Database Administrator', location: 'Austin, TX', type: 'Full-time', salary: '$95K - $125K', color: 'bg-red-500' },
  { company: 'Figma', logo: 'F', title: 'Product Manager', location: 'San Francisco', type: 'Full-time', salary: '$140K - $180K', color: 'bg-purple-600' },
];

const pricingPlans = [
  { name: 'BASIC PLAN', price: 59.66, features: ['5 Job Posts', 'Standard Support', 'Candidate Database Access', 'Custom Dashboard', 'Email Alerts'], popular: false },
  { name: 'STANDARD PLAN', price: 80, features: ['15 Job Posts', 'Priority Support', 'Featured Listings', 'Advanced Analytics', 'Team Management'], popular: true },
  { name: 'PREMIUM PLAN', price: 140, features: ['Unlimited Job Posts', '24/7 Dedicated Support', 'Global Reach', 'White-labeling', 'API Access'], popular: false },
];

const testimonials = [
  { name: 'Adam Smith', role: 'Co-Founder, TechFlow', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face', text: "We filled a critical engineering role in days, not months. JobNestly made our hiring process clear and efficient." },
  { name: 'Robert Son', role: 'Product Manager', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face', text: "The recommendations were relevant and timely. I quickly found roles that matched my background and goals." },
];

const blogPosts = [
  { title: '10 Resume Updates That Improve Interview Response Rates', category: 'CAREER', date: '15 APR', image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600&h=400&fit=crop', comments: 12, readTime: '5 Min Read' },
  { title: 'Remote Hiring in 2026: What U.S. Teams Need to Know', category: 'HIRING', date: '22 MAR', image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop', comments: 68, readTime: '6 Min Read' },
  { title: 'Top 5 Skills U.S. Employers Prioritize in Software Hiring', category: 'HIRING', date: '10 FEB', image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop', comments: 25, readTime: '4 Min Read' },
];

export default function Home() {
  const [email, setEmail] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [homeDropdownOpen, setHomeDropdownOpen] = useState(false);
  const [mobileHomeOpen, setMobileHomeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <Preloader />
      {/* Top Bar */}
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

      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-[#5B4FD6] rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </div>
              <span className="text-xl font-bold text-[#1a1a2e]">Job<span className="text-[#5B4FD6]">Nestly</span></span>
            </Link>

            <nav className="hidden lg:flex items-center gap-8">
              <div
                className="relative"
                onMouseEnter={() => setHomeDropdownOpen(true)}
                onMouseLeave={() => setHomeDropdownOpen(false)}
              >
                <button className="text-sm font-medium text-[#5B4FD6] hover:text-[#4A3FC5] flex items-center gap-1">
                  Home
                  <svg className={`w-4 h-4 transition-transform ${homeDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {homeDropdownOpen && (
                  <div className="absolute top-full left-0 pt-3 z-50">
                    <div className="bg-white rounded-xl shadow-lg border border-gray-100 py-2 min-w-[180px]">
                      <Link href="/" className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#5B4FD6]/5 hover:text-[#5B4FD6] transition-colors">Home (Default)</Link>
                      <Link href="/home-2" className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#5B4FD6]/5 hover:text-[#5B4FD6] transition-colors">Home Version 02</Link>
                      <Link href="/home-3" className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#5B4FD6]/5 hover:text-[#5B4FD6] transition-colors">Home Version 03</Link>
                    </div>
                  </div>
                )}
              </div>
              <Link href="/about" className="text-sm font-medium text-gray-600 hover:text-[#5B4FD6]">About</Link>
              <Link href="/services" className="text-sm font-medium text-gray-600 hover:text-[#5B4FD6]">Services</Link>
              <Link href="/jobs" className="text-sm font-medium text-gray-600 hover:text-[#5B4FD6]">Jobs</Link>
              <Link href="/insights" className="text-sm font-medium text-gray-600 hover:text-[#5B4FD6]">Insights</Link>
              <Link href="/contact" className="text-sm font-medium text-gray-600 hover:text-[#5B4FD6]">Contact</Link>
            </nav>

            <div className="flex items-center gap-4">
              <Link href="/register" className="hidden md:inline-flex text-sm font-medium text-gray-600 hover:text-[#5B4FD6]">Register</Link>
              <Link href="/post-job" className="bg-[#5B4FD6] text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-[#4A3FC5] transition-colors">
                Post a Job
              </Link>
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden text-gray-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 py-4 px-4">
            <nav className="flex flex-col gap-3">
              <div>
                <button
                  onClick={() => setMobileHomeOpen(!mobileHomeOpen)}
                  className="text-sm font-medium text-[#5B4FD6] flex items-center gap-1 w-full"
                >
                  Home
                  <svg className={`w-4 h-4 transition-transform ${mobileHomeOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {mobileHomeOpen && (
                  <div className="ml-4 mt-2 flex flex-col gap-2 border-l-2 border-[#5B4FD6]/20 pl-3">
                    <Link href="/" className="text-sm font-medium text-gray-600 hover:text-[#5B4FD6]">Home (Default)</Link>
                    <Link href="/home-2" className="text-sm font-medium text-gray-600 hover:text-[#5B4FD6]">Home Version 02</Link>
                    <Link href="/home-3" className="text-sm font-medium text-gray-600 hover:text-[#5B4FD6]">Home Version 03</Link>
                  </div>
                )}
              </div>
              <Link href="/about" className="text-sm font-medium text-gray-600">About</Link>
              <Link href="/services" className="text-sm font-medium text-gray-600">Services</Link>
              <Link href="/jobs" className="text-sm font-medium text-gray-600">Jobs</Link>
              <Link href="/insights" className="text-sm font-medium text-gray-600">Insights</Link>
              <Link href="/contact" className="text-sm font-medium text-gray-600">Contact</Link>
              <Link href="/register" className="text-sm font-medium text-gray-600">Register</Link>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-purple-50 via-white to-green-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection direction="left">
              <span className="bg-[#5B4FD6]/10 text-[#5B4FD6] text-xs font-medium px-4 py-2 rounded-full">
                Trusted Hiring Platform Across the U.S.
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-[#1a1a2e] mt-6 mb-4 leading-tight">
                Build Your Next <span className="text-[#5B4FD6]">Career Move</span> with JobNestly
              </h1>
              <p className="text-gray-600 mb-8 max-w-md">
                Connect with verified employers, discover high-fit roles, and apply faster with confidence.
              </p>

              <div className="bg-white rounded-xl shadow-lg p-2 flex flex-col sm:flex-row gap-2 mb-8">
                <div className="flex-1 flex items-center gap-2 px-4">
                  <span className="text-gray-400">🔍</span>
                  <input type="text" placeholder="Job title or keyword" className="w-full py-3 text-sm focus:outline-none" />
                </div>
                <div className="flex-1 flex items-center gap-2 px-4 border-t sm:border-t-0 sm:border-l border-gray-200">
                  <span className="text-gray-400">📍</span>
                  <input type="text" placeholder="City or remote" className="w-full py-3 text-sm focus:outline-none" />
                </div>
                <Link href="/jobs" className="bg-[#5B4FD6] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#4A3FC5] transition-colors text-center">
                  Find Jobs →
                </Link>
              </div>

              <div className="flex items-center gap-8">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="w-10 h-10 bg-[#5B4FD6]/10 rounded-lg flex items-center justify-center text-[#5B4FD6]">📋</span>
                    <span className="text-2xl font-bold text-[#1a1a2e]">12K+</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">Active Listings</p>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="w-10 h-10 bg-[#5B4FD6]/10 rounded-lg flex items-center justify-center text-[#5B4FD6]">👥</span>
                    <span className="text-2xl font-bold text-[#1a1a2e]">450+</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">Hiring Teams</p>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="w-10 h-10 bg-[#10B981]/10 rounded-lg flex items-center justify-center text-[#10B981]">✓</span>
                    <span className="text-2xl font-bold text-[#1a1a2e]">98%</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">Placement Satisfaction</p>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right" delay={200}>
              <div className="relative">
                <Image src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&h=900&fit=crop" alt="Professional" width={500} height={600} className="rounded-3xl object-cover" />
                <div className="absolute -top-4 -right-4 bg-white rounded-xl shadow-lg p-3 flex items-center gap-3">
                  <div className="flex -space-x-2">
                    <div className="w-8 h-8 rounded-full bg-purple-200"></div>
                    <div className="w-8 h-8 rounded-full bg-blue-200"></div>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#1a1a2e]">5K+ Candidates</div>
                    <div className="text-xs text-gray-500">Applied this week</div>
                  </div>
                </div>
                <div className="absolute top-1/2 -left-8 bg-white rounded-xl shadow-lg p-4">
                  <div className="text-xs text-gray-500 mb-1">Pay Range</div>
                  <div className="text-sm font-bold text-[#1a1a2e]">Insight</div>
                  <div className="text-xs text-[#5B4FD6] mt-1">$75K - $120K</div>
                </div>
                <div className="absolute bottom-8 -right-4 bg-white rounded-xl shadow-lg p-3 flex items-center gap-2">
                  <span className="text-[#10B981]">✓</span>
                  <div>
                    <div className="text-xs font-bold text-[#1a1a2e]">Verified</div>
                    <div className="text-xs text-gray-500">Employer Profile</div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Smart Hiring Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left">
              <div className="relative">
                <Image src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop" alt="Team" width={500} height={400} className="rounded-2xl object-cover" />
                <div className="absolute top-4 right-4 bg-[#5B4FD6] text-white p-4 rounded-xl">
                  <div className="text-3xl font-bold">25+</div>
                  <div className="text-xs">YEARS OF<br/>EXPERIENCE</div>
                </div>
                <button className="absolute bottom-1/2 left-1/2 -translate-x-1/2 w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                  <span className="text-[#5B4FD6] text-xl">▶</span>
                </button>
                <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-purple-100 rounded-2xl -z-10"></div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right" delay={200}>
              <span className="bg-[#5B4FD6]/10 text-[#5B4FD6] text-xs font-medium px-4 py-2 rounded-full">
                ABOUT JOBNESTLY
              </span>
              <h2 className="text-3xl font-bold text-[#1a1a2e] mt-4 mb-4">
                Smart Hiring for <span className="text-[#5B4FD6]">Job Seekers & Employers</span>
              </h2>
              <p className="text-gray-600 mb-6">
                JobNestly helps U.S. professionals and employers connect faster through clear, trusted, and efficient hiring workflows.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="text-[#5B4FD6] text-xl mb-2">💰</div>
                  <div className="font-bold text-[#1a1a2e] text-sm">Transparent Pricing</div>
                  <div className="text-xs text-gray-500 mt-1">Clear plans built for teams of every size.</div>
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="text-[#5B4FD6] text-xl mb-2">✓</div>
                  <div className="font-bold text-[#1a1a2e] text-sm">Verified Talent</div>
                  <div className="text-xs text-gray-500 mt-1">Connect with qualified professionals and trusted employers.</div>
                </div>
              </div>

              <ul className="space-y-3 mb-6">
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="text-[#10B981]">✓</span> Precision Role Matching
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="text-[#10B981]">✓</span> Fast, Simple Applications
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="text-[#10B981]">✓</span> Support for Every Hiring Stage
                </li>
              </ul>

              <Link href="/about" className="inline-flex items-center gap-2 bg-[#5B4FD6] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#4A3FC5] transition-colors">
                Learn More →
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <AnimatedSection>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
              <div>
                <span className="bg-[#5B4FD6]/10 text-[#5B4FD6] text-xs font-medium px-4 py-2 rounded-full">
                  EXPLORE CATEGORIES
                </span>
                <h2 className="text-3xl font-bold text-[#1a1a2e] mt-4">
                  One Platform for <span className="text-[#5B4FD6]">Every Career Path</span>
                </h2>
              </div>
              <p className="text-gray-600 mt-4 md:mt-0 max-w-xs">
                Browse curated categories to quickly find roles that match your goals and skills.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((cat, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <Link href="/jobs" className="block bg-white rounded-xl p-6 border border-gray-100 hover:border-[#5B4FD6]/30 hover:shadow-lg transition-all group">
                  <div className="w-12 h-12 bg-[#5B4FD6]/10 rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:bg-[#5B4FD6] group-hover:text-white transition-colors">
                    {cat.icon}
                  </div>
                  <h3 className="font-bold text-[#1a1a2e] mb-1">{cat.name}</h3>
                  <p className="text-sm text-gray-500 mb-3">{cat.roles} Open Roles</p>
                  <span className="text-sm text-[#5B4FD6] font-medium flex items-center gap-1">
                    View Roles <span>→</span>
                  </span>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <AnimatedSection>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
              <div>
                <span className="bg-[#5B4FD6]/10 text-[#5B4FD6] text-xs font-medium px-4 py-2 rounded-full">
                  LATEST OPPORTUNITIES
                </span>
                <h2 className="text-3xl font-bold text-[#1a1a2e] mt-4">
                  Featured <span className="text-[#5B4FD6]">Job Openings</span>
                </h2>
              </div>
              <p className="text-gray-600 mt-4 md:mt-0">
                Explore high-quality openings from trusted employers across the U.S.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredJobs.map((job, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <Link href="/jobs/job-detail" className="block bg-white rounded-xl border border-gray-100 p-5 hover:shadow-lg hover:border-[#5B4FD6]/30 transition-all">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-12 h-12 ${job.color} rounded-xl flex items-center justify-center text-white font-bold text-lg`}>
                      {job.logo}
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${job.type === 'Remote' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                      {job.type}
                    </span>
                  </div>
                  <h3 className="font-bold text-[#1a1a2e] mb-2">{job.title}</h3>
                  <p className="text-sm text-gray-500 flex items-center gap-1 mb-3">📍 {job.company} · {job.location}</p>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">Build high-performance mobile experiences with a product-driven engineering team.</p>
                  <div className="flex items-center justify-between">
                    <span className="text-[#5B4FD6] font-bold">{job.salary}</span>
                    <span className="text-sm text-[#5B4FD6] font-medium flex items-center gap-1">
                      Apply <span>→</span>
                    </span>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={400}>
            <div className="text-center mt-8">
              <Link href="/jobs" className="inline-flex items-center gap-2 bg-[#5B4FD6]/10 text-[#5B4FD6] px-6 py-3 rounded-lg font-medium hover:bg-[#5B4FD6] hover:text-white transition-colors">
                Load More Openings
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Better Matches Section */}
      <section className="py-20 bg-gradient-to-br from-purple-50 via-white to-green-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left">
              <span className="bg-[#5B4FD6]/10 text-[#5B4FD6] text-xs font-medium px-4 py-2 rounded-full">
                WHY JOBNESTLY
              </span>
              <h2 className="text-3xl font-bold text-[#1a1a2e] mt-4 mb-4">
                Better Matches. <span className="text-[#5B4FD6]">Faster Hiring.</span>
              </h2>
              <p className="text-gray-600 mb-8">
                We simplify hiring for U.S. job seekers and employers with verified listings, clear workflows, and responsive support.
              </p>

              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="flex gap-3">
                  <div className="w-10 h-10 bg-[#5B4FD6]/10 rounded-lg flex items-center justify-center text-[#5B4FD6] flex-shrink-0">✓</div>
                  <div>
                    <div className="font-bold text-[#1a1a2e] text-sm">Verified Jobs</div>
                    <div className="text-xs text-gray-500">Every role is reviewed for quality and trust.</div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-10 h-10 bg-[#5B4FD6]/10 rounded-lg flex items-center justify-center text-[#5B4FD6] flex-shrink-0">⭐</div>
                  <div>
                    <div className="font-bold text-[#1a1a2e] text-sm">Expert Guidance</div>
                    <div className="text-xs text-gray-500">Get practical support to move faster with confidence.</div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-10 h-10 bg-[#5B4FD6]/10 rounded-lg flex items-center justify-center text-[#5B4FD6] flex-shrink-0">⚡</div>
                  <div>
                    <div className="font-bold text-[#1a1a2e] text-sm">Fast Results</div>
                    <div className="text-xs text-gray-500">Apply quickly and stay on top of your progress.</div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-10 h-10 bg-[#5B4FD6]/10 rounded-lg flex items-center justify-center text-[#5B4FD6] flex-shrink-0">🔒</div>
                  <div>
                    <div className="font-bold text-[#1a1a2e] text-sm">Privacy First</div>
                    <div className="text-xs text-gray-500">Your data is protected with modern security standards.</div>
                  </div>
                </div>
              </div>

              <Link href="/about" className="inline-flex items-center gap-2 bg-[#5B4FD6] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#4A3FC5] transition-colors">
                Why JobNestly →
              </Link>
            </AnimatedSection>

            <AnimatedSection direction="right" delay={200}>
              <div className="relative">
                <Image src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop" alt="Team working" width={500} height={400} className="rounded-2xl object-cover" />
                <div className="absolute top-4 right-4 bg-white rounded-xl shadow-lg px-4 py-2 flex items-center gap-2">
                  <span className="text-[#5B4FD6]">🏢</span>
                  <div>
                    <div className="text-xs font-bold text-[#1a1a2e]">Enterprise-Grade</div>
                    <div className="text-xs text-gray-500">Security</div>
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 bg-white rounded-xl shadow-lg px-4 py-3 flex items-center gap-3">
                  <button className="w-10 h-10 bg-[#5B4FD6] rounded-full flex items-center justify-center text-white">▶</button>
                  <div>
                    <div className="text-sm font-bold text-[#1a1a2e]">Watch How We Work</div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Top Openings Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <AnimatedSection>
            <div className="text-center mb-12">
              <span className="bg-[#5B4FD6]/10 text-[#5B4FD6] text-xs font-medium px-4 py-2 rounded-full">
                DAILY UPDATES
              </span>
              <h2 className="text-3xl font-bold text-[#1a1a2e] mt-4">
                Today's Top <span className="text-[#5B4FD6]">Openings</span>
              </h2>
              <p className="text-gray-600 mt-2">Fresh roles selected for quality, growth potential, and fit.</p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {topJobs.map((job, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <Link href="/jobs/job-detail" className="block bg-white rounded-xl border border-gray-100 p-5 hover:shadow-lg hover:border-[#5B4FD6]/30 transition-all">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-12 h-12 ${job.color} rounded-xl flex items-center justify-center text-white font-bold text-lg`}>
                      {job.logo}
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${job.type === 'Remote' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                      {job.type}
                    </span>
                  </div>
                  <h3 className="font-bold text-[#1a1a2e] mb-2">{job.title}</h3>
                  <p className="text-sm text-gray-500 flex items-center gap-1 mb-3">📍 {job.company} · {job.location}</p>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">Build scalable cloud services on a high-impact engineering team.</p>
                  <div className="flex items-center justify-between">
                    <span className="text-[#5B4FD6] font-bold">{job.salary}</span>
                    <span className="text-sm text-[#5B4FD6] font-medium flex items-center gap-1">
                      Apply <span>→</span>
                    </span>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={400}>
            <div className="text-center mt-8">
              <Link href="/jobs" className="inline-flex items-center gap-2 bg-[#5B4FD6]/10 text-[#5B4FD6] px-6 py-3 rounded-lg font-medium hover:bg-[#5B4FD6] hover:text-white transition-colors">
                Load More Openings
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <AnimatedSection>
            <div className="text-center mb-12">
              <span className="bg-[#5B4FD6]/10 text-[#5B4FD6] text-xs font-medium px-4 py-2 rounded-full">
                PRICING PLANS
              </span>
              <h2 className="text-3xl font-bold text-[#1a1a2e] mt-4">
                Plans Built for Hiring Success
              </h2>
              <p className="text-gray-600 mt-2">Choose a plan that fits your hiring goals and growth stage.</p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan, i) => (
              <AnimatedSection key={i} delay={i * 150} direction="scale">
                <div className={`rounded-2xl p-8 h-full ${plan.popular ? 'bg-[#5B4FD6] text-white ring-4 ring-[#5B4FD6]/20 scale-105' : 'bg-white border border-gray-200'}`}>
                  {plan.popular && <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full">POPULAR</span>}
                  <h3 className={`text-sm font-bold mt-4 mb-2 ${plan.popular ? 'text-white' : 'text-gray-500'}`}>{plan.name}</h3>
                  <div className="mb-6">
                    <span className="text-4xl font-bold">${plan.price}</span>
                    <span className={`text-sm ${plan.popular ? 'text-white/70' : 'text-gray-500'}`}> /Month</span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feat, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm">
                        <span className="text-[#10B981]">✓</span>
                        <span className={plan.popular ? 'text-white/90' : 'text-gray-600'}>{feat}</span>
                      </li>
                    ))}
                  </ul>
                  <button className={`w-full py-3 rounded-lg font-medium transition-colors ${plan.popular ? 'bg-white text-[#5B4FD6] hover:bg-gray-100' : 'bg-[#5B4FD6] text-white hover:bg-[#4A3FC5]'}`}>
                    Choose Plan
                  </button>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-[#0f172a]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: '📊', value: '1.25K', label: 'Successful Placements', color: '#5B4FD6' },
              { icon: '👥', value: '500+', label: 'Hiring Specialists', color: '#10B981' },
              { icon: '😊', value: '1.33K', label: 'Satisfied Clients', color: '#5B4FD6' },
              { icon: '📈', value: '100%', label: 'Service Quality', color: '#10B981' },
            ].map((stat, i) => (
              <AnimatedSection key={i} delay={i * 100} direction="scale">
                <div className="text-center">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3" style={{ backgroundColor: `${stat.color}20` }}>
                    <span style={{ color: stat.color }}>{stat.icon}</span>
                  </div>
                  <div className="text-3xl font-bold text-white">{stat.value}</div>
                  <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Jobs by Location */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <AnimatedSection>
            <div className="text-center mb-12">
              <span className="bg-[#5B4FD6]/10 text-[#5B4FD6] text-xs font-medium px-4 py-2 rounded-full">
                EXPLORE CITIES
              </span>
              <h2 className="text-3xl font-bold text-[#1a1a2e] mt-4">
                Jobs by <span className="text-[#5B4FD6]">Location</span>
              </h2>
              <p className="text-gray-600 mt-2">Find verified opportunities in top U.S. cities and remote-first teams.</p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <AnimatedSection direction="left">
              <div className="relative rounded-2xl overflow-hidden h-80">
                <Image src="https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&h=500&fit=crop" alt="London" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute top-4 right-4 bg-[#10B981] text-white text-xs px-3 py-1 rounded-full">TRENDING</div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-xl font-bold">London, UK</h3>
                  <p className="text-sm text-white/80">1,250+ Open Roles</p>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={100}>
              <div className="grid grid-rows-2 gap-6 h-80">
                <div className="relative rounded-2xl overflow-hidden">
                  <Image src="https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800&h=500&fit=crop" alt="Mumbai" fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="font-bold">Mumbai</h3>
                    <p className="text-xs text-white/80">850 Open Roles</p>
                  </div>
                </div>
                <div className="relative rounded-2xl overflow-hidden">
                  <Image src="https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&h=500&fit=crop" alt="New York" fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="font-bold">New York</h3>
                    <p className="text-xs text-white/80">2.4K Open Roles</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right" delay={200}>
              <div className="relative rounded-2xl overflow-hidden h-80">
                <Image src="https://images.unsplash.com/photo-1513326738677-b964603b136d?w=800&h=500&fit=crop" alt="Moscow" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-xl font-bold">Moscow, Russia</h3>
                  <p className="text-sm text-white/80">420 Open Roles</p>
                </div>
              </div>
            </AnimatedSection>
          </div>

          <AnimatedSection delay={300}>
            <div className="text-center mt-8">
              <Link href="/jobs" className="inline-flex items-center gap-2 border-2 border-[#5B4FD6] text-[#5B4FD6] px-6 py-3 rounded-lg font-medium hover:bg-[#5B4FD6] hover:text-white transition-colors">
                Explore All Locations 🌍
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <AnimatedSection>
            <div className="text-center mb-12">
              <span className="bg-[#5B4FD6]/10 text-[#5B4FD6] text-xs font-medium px-4 py-2 rounded-full">
                TESTIMONIALS
              </span>
              <h2 className="text-3xl font-bold text-[#1a1a2e] mt-4">
                What Our <span className="text-[#5B4FD6]">Community</span> Says
              </h2>
              <p className="text-gray-600 mt-2">Feedback from job seekers and employers who hire and grow with JobNestly.</p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((t, i) => (
              <AnimatedSection key={i} delay={i * 150}>
                <div className="bg-white rounded-2xl p-8 shadow-sm h-full">
                  <div className="text-4xl text-[#5B4FD6] mb-4">"</div>
                  <p className="text-gray-600 italic mb-6">{t.text}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Image src={t.avatar} alt={t.name} width={48} height={48} className="rounded-full object-cover" />
                      <div>
                        <div className="font-bold text-[#1a1a2e] text-sm">{t.name}</div>
                        <div className="text-xs text-gray-500">{t.role}</div>
                      </div>
                    </div>
                    <div className="text-yellow-500">★★★★★</div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <AnimatedSection>
            <div className="text-center mb-12">
              <span className="bg-[#5B4FD6]/10 text-[#5B4FD6] text-xs font-medium px-4 py-2 rounded-full">
                INSIGHTS
              </span>
              <h2 className="text-3xl font-bold text-[#1a1a2e] mt-4">
                Latest <span className="text-[#5B4FD6]">Career & Hiring</span> Insights
              </h2>
              <p className="text-gray-600 mt-2">Practical guides for candidates and employers across the U.S. market.</p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogPosts.map((post, i) => (
              <AnimatedSection key={i} delay={i * 150}>
                <Link href="/insights/insight-detail" className="block group">
                  <div className="relative h-48 rounded-xl overflow-hidden mb-4">
                    <Image src={post.image} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-4 left-4 bg-[#5B4FD6] text-white text-xs px-3 py-1 rounded-full">{post.category}</div>
                    <div className="absolute top-4 right-4 bg-white text-[#1a1a2e] text-xs px-3 py-1 rounded-full font-bold">{post.date}</div>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-gray-500 mb-2">
                    <span>👤 Admin</span>
                    <span>💬 {post.comments} Comments</span>
                    <span>⏱ {post.readTime}</span>
                  </div>
                  <h3 className="font-bold text-[#1a1a2e] mb-2 group-hover:text-[#5B4FD6]">{post.title}</h3>
                  <span className="text-sm text-[#5B4FD6] font-medium flex items-center gap-1">
                    CONTINUE READING →
                  </span>
                </Link>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={450}>
            <div className="text-center mt-8">
              <Link href="/insights" className="inline-flex items-center gap-2 bg-[#5B4FD6] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#4A3FC5] transition-colors">
                Browse All Insights →
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-[#0f172a]">
        <div className="max-w-7xl mx-auto px-4">
          <AnimatedSection>
            <div className="text-center mb-12">
              <span className="bg-[#5B4FD6]/20 text-[#5B4FD6] text-xs font-medium px-4 py-2 rounded-full">
                CONTACT JOBNESTLY
              </span>
              <h2 className="text-3xl font-bold text-white mt-4">
                Let's Talk Hiring <span className="text-[#5B4FD6]">and Career Growth</span>
              </h2>
              <p className="text-gray-400 mt-2">Questions about hiring or job search? Our team is ready to help.</p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <AnimatedSection direction="left">
              <div className="bg-white rounded-2xl p-8">
                <h3 className="text-xl font-bold text-[#1a1a2e] mb-6">Send a Message</h3>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <input type="text" placeholder="👤 Full Name" className="px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5B4FD6]" />
                  <input type="email" placeholder="✉ Email Address" className="px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5B4FD6]" />
                </div>
                <input type="text" placeholder="📋 Subject" className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5B4FD6] mb-4" />
                <textarea placeholder="💬 Tell us what you need" rows={4} className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5B4FD6] mb-4"></textarea>
                <button className="w-full bg-[#5B4FD6] text-white py-3 rounded-lg font-medium hover:bg-[#4A3FC5] transition-colors">
                  Submit →
                </button>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right" delay={200}>
              <div className="bg-[#1a1a3e] rounded-2xl p-8 text-white h-full">
                <h3 className="text-xl font-bold mb-6">Contact Details</h3>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-[#5B4FD6]/20 rounded-lg flex items-center justify-center text-[#5B4FD6] flex-shrink-0">📍</div>
                    <div>
                      <div className="font-bold text-sm">Our Location</div>
                      <div className="text-sm text-gray-400">3860 Commercial Street, Fratton Road, New York, United States</div>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-[#5B4FD6]/20 rounded-lg flex items-center justify-center text-[#5B4FD6] flex-shrink-0">📞</div>
                    <div>
                      <div className="font-bold text-sm">Phone Number</div>
                      <div className="text-sm text-gray-400">+1 (800) 555-0199<br/>+1 (800) 123-0144</div>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-[#5B4FD6]/20 rounded-lg flex items-center justify-center text-[#5B4FD6] flex-shrink-0">✉</div>
                    <div>
                      <div className="font-bold text-sm">Email Address</div>
                      <div className="text-sm text-gray-400">support@jobnestly.com<br/>hello@jobnestly.com</div>
                    </div>
                  </div>
                </div>
                <div className="mt-8">
                  <div className="text-sm text-gray-400 mb-3">Connect with us</div>
                  <div className="flex gap-3">
                    <span className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#5B4FD6] cursor-pointer transition-colors">f</span>
                    <span className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#5B4FD6] cursor-pointer transition-colors">𝕏</span>
                    <span className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#5B4FD6] cursor-pointer transition-colors">in</span>
                    <span className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#5B4FD6] cursor-pointer transition-colors">✉</span>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-b from-[#0f172a] to-[#0a0f1a] text-white">
        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-4 pt-16 pb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            {/* Brand & Newsletter Column */}
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 bg-gradient-to-br from-[#5B4FD6] to-[#7C6FE0] rounded-xl flex items-center justify-center shadow-lg shadow-[#5B4FD6]/20">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                  </svg>
                </div>
                <span className="text-xl font-bold tracking-tight">Job<span className="text-[#8B7FF0]">Nestly</span></span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
                Connecting top talent with trusted employers across the United States. Your career journey starts here.
              </p>

              {/* Newsletter */}
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-5 border border-white/10">
                <div className="flex items-center gap-2 mb-3">
                  <svg className="w-5 h-5 text-[#8B7FF0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                    className="flex-1 px-4 py-2.5 rounded-xl bg-white/10 border border-white/10 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-[#5B4FD6] focus:ring-1 focus:ring-[#5B4FD6] transition-all"
                  />
                  <button className="bg-gradient-to-r from-[#5B4FD6] to-[#7C6FE0] text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:from-[#4A3FC5] hover:to-[#6B5ED0] transition-all shadow-lg shadow-[#5B4FD6]/25 hover:shadow-[#5B4FD6]/40">
                    Join
                  </button>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex gap-3 mt-6">
                {[
                  { name: 'Facebook', icon: 'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z' },
                  { name: 'Twitter', icon: 'M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z' },
                  { name: 'LinkedIn', icon: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 6a2 2 0 100-4 2 2 0 000 4z' },
                  { name: 'Instagram', icon: 'M16 4H8a4 4 0 00-4 4v8a4 4 0 004 4h8a4 4 0 004-4V8a4 4 0 00-4-4zm-4 11a3 3 0 110-6 3 3 0 010 6zm3.5-7a1 1 0 110-2 1 1 0 010 2z' },
                ].map((social) => (
                  <a
                    key={social.name}
                    href="#"
                    className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-gray-400 hover:bg-[#5B4FD6] hover:text-white transition-all duration-300 border border-white/5 hover:border-[#5B4FD6]"
                    aria-label={social.name}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path d={social.icon} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {/* For Candidates */}
            <div className="lg:col-span-2">
              <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-5 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#5B4FD6] rounded-full"></span>
                For Candidates
              </h4>
              <ul className="space-y-3">
                {[
                  { label: 'Browse Jobs', href: '/jobs' },
                  { label: 'Dashboard', href: '/register' },
                  { label: 'Job Alerts', href: '/' },
                  { label: 'Saved Jobs', href: '/' },
                  { label: 'Applied Jobs', href: '/' },
                ].map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-gray-400 text-sm hover:text-white hover:pl-1 transition-all duration-200 flex items-center gap-2"
                    >
                      <svg className="w-3 h-3 text-[#5B4FD6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* For Employers */}
            <div className="lg:col-span-2">
              <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-5 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#5B4FD6] rounded-full"></span>
                For Employers
              </h4>
              <ul className="space-y-3">
                {[
                  { label: 'Post a Job', href: '/post-job' },
                  { label: 'Browse Candidates', href: '/' },
                  { label: 'Employer Dashboard', href: '/' },
                  { label: 'Solutions', href: '/services' },
                  { label: 'Pricing Plans', href: '/pricing' },
                ].map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-gray-400 text-sm hover:text-white hover:pl-1 transition-all duration-200 flex items-center gap-2"
                    >
                      <svg className="w-3 h-3 text-[#5B4FD6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Support */}
            <div className="lg:col-span-4">
              <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-5 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#5B4FD6] rounded-full"></span>
                Contact & Support
              </h4>

              {/* Contact Cards */}
              <div className="space-y-3 mb-6">
                <a
                  href="tel:+18005550199"
                  className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/5 hover:border-[#5B4FD6]/50 hover:bg-white/10 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-[#5B4FD6] to-[#7C6FE0] rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#5B4FD6]/20 group-hover:shadow-[#5B4FD6]/40 transition-shadow">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider font-medium">Call Us</div>
                    <div className="text-sm font-bold text-white group-hover:text-[#8B7FF0] transition-colors">+1 (800) 555-0199</div>
                  </div>
                </a>

                <a
                  href="mailto:support@jobnestly.com"
                  className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/5 hover:border-[#5B4FD6]/50 hover:bg-white/10 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-[#5B4FD6] to-[#7C6FE0] rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#5B4FD6]/20 group-hover:shadow-[#5B4FD6]/40 transition-shadow">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider font-medium">Email Us</div>
                    <div className="text-sm font-bold text-white group-hover:text-[#8B7FF0] transition-colors">support@jobnestly.com</div>
                  </div>
                </a>
              </div>

              {/* Business Hours */}
              <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                <div className="flex items-center gap-2 mb-3">
                  <svg className="w-4 h-4 text-[#8B7FF0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">Business Hours</span>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Mon - Fri</span>
                    <span className="text-white font-medium">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Saturday</span>
                    <span className="text-white font-medium">10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Sunday</span>
                    <span className="text-red-400 font-medium">Closed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-sm text-gray-500">
                © {new Date().getFullYear()} JobNestly. All rights reserved.
              </div>
              <div className="flex flex-wrap justify-center gap-6 text-sm">
                <Link href="/privacy" className="text-gray-500 hover:text-white transition-colors duration-200">Privacy Policy</Link>
                <Link href="/terms" className="text-gray-500 hover:text-white transition-colors duration-200">Terms & Conditions</Link>
                <Link href="/contact" className="text-gray-500 hover:text-white transition-colors duration-200">Support</Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
      <BackToTop />
    </div>
  );
}
