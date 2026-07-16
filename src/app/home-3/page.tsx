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
      ([entry]) => { if (entry.isIntersecting) { setIsInView(true); observer.unobserve(entry.target); } },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, isInView };
}

function AnimatedSection({ children, className = '', delay = 0 }: {
  children: React.ReactNode; className?: string; delay?: number;
}) {
  const { ref, isInView } = useInView(0.1);
  return (
    <div ref={ref} className={className} style={{
      opacity: isInView ? 1 : 0, transform: isInView ? 'none' : 'translateY(30px)',
      transition: `opacity 0.6s ease-out ${delay}ms, transform 0.6s ease-out ${delay}ms`,
    }}>{children}</div>
  );
}

const categories = [
  { name: 'Graphic & Design', icon: '🎨', sub: ['Logo Design', 'Brand Identity', 'Web Graphics', 'Packaging Design'] },
  { name: 'Digital Marketing', icon: '📈', sub: ['SEO', 'Social Media', 'PPC Advertising', 'Email Marketing'] },
  { name: 'Programming & Tech', icon: '💻', sub: ['Web Development', 'Mobile Apps', 'Software', 'AI Development'] },
  { name: 'Writing & Translation', icon: '✍️', sub: ['Content Writing', 'Technical Writing', 'Translation', 'Editing'] },
  { name: 'Videos & Animation', icon: '🎬', sub: ['Video Editing', 'Motion Graphics', '2D/3D Animation', 'Production'] },
  { name: 'Music & Audio', icon: '🎵', sub: ['Music Production', 'Voice Over', 'Audio Engineering', 'Sound Effects'] },
];

const featuredServices = [
  { title: 'Professional SEO services to boost visibility', category: 'Digital Marketing', seller: 'Floyd Miles', rating: 4.9, reviews: 482, price: 75, image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop' },
  { title: 'I will create stunning logo designs for you', category: 'Graphic & Design', seller: 'Cameron', rating: 4.9, reviews: 482, price: 75, image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=600&h=400&fit=crop' },
  { title: 'UI UX design for App in Figma', category: 'UI/UX Design', seller: 'Theresa Webb', rating: 4.9, reviews: 482, price: 75, image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&h=400&fit=crop' },
  { title: 'Document translation with accuracy', category: 'Writing', seller: 'Marvin McKinney', rating: 4.9, reviews: 482, price: 75, image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop' },
  { title: 'Background illustration & concept art', category: 'Graphic & Design', seller: 'Kristin Watson', rating: 4.9, reviews: 482, price: 75, image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=600&h=400&fit=crop' },
  { title: 'WordPress website with Elementor Pro', category: 'Programming', seller: 'Arlene McCoy', rating: 4.9, reviews: 482, price: 75, image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&h=400&fit=crop' },
];

const latestProjects = [
  { title: 'Figma mockup needed for electrical contractor website', budget: '$2,800', proposals: '50+', location: 'Las Vegas, USA', tags: ['Graphic Design', 'Website Design', 'Figma'], time: '2 days ago' },
  { title: 'Email confirmation design for ticket buying app', budget: '$170', proposals: '12', location: 'New York, USA', tags: ['UI/UX Design', 'Figma', 'Mobile'], time: '1 day ago' },
  { title: 'Website design for online tutoring platform', budget: '$50-70/hr', proposals: '30+', location: 'San Francisco, USA', tags: ['Web Design', 'React', 'Responsive'], time: '3 days ago' },
  { title: 'Redesign the first screen of main landing page', budget: '$20-30/hr', proposals: '25+', location: 'Austin, USA', tags: ['UI/UX', 'Figma', 'Landing Page'], time: '5 hours ago' },
];

const testimonials = [
  { name: 'Liam Anderson', role: 'Head of Recruitment', text: 'Choosing this platform was the best decision we made for our business. Their expertise in connecting talent has significantly boosted our hiring.', avatar: 'LA' },
  { name: 'Emily Johnson', role: 'Product Manager', text: 'The quality of freelancers here is outstanding. We found the perfect developer for our project within 48 hours. Highly recommended!', avatar: 'EJ' },
  { name: 'Alexander Peter', role: 'Startup Founder', text: 'As a startup, we needed affordable yet skilled talent. This platform delivered beyond our expectations. The matching algorithm is incredible.', avatar: 'AP' },
];

const blogPosts = [
  { title: 'Boosting your freelancing game: AI tools for efficiency', category: 'Freelancers', date: 'Feb 28, 2024', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop' },
  { title: '5 ways to enhance your business website in 2026', category: 'Development', date: 'Feb 28, 2024', image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=600&h=400&fit=crop' },
  { title: 'How No-Code Solutions Let You Build Apps Without Coding', category: 'Marketing', date: 'Feb 28, 2024', image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&h=400&fit=crop' },
];

const serviceTabs = ['All', 'Graphic & Design', 'Digital Marketing', 'Development', 'UI/UX Design', 'Writing'];

export default function Home3Page() {
  const [email, setEmail] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [homeDropdownOpen, setHomeDropdownOpen] = useState(false);
  const [mobileHomeOpen, setMobileHomeOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('All');
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <div className="min-h-screen bg-white">
      <Preloader />
      {/* Top Bar */}
      <div className="bg-[#7C3AED] text-white text-xs py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span>✉ hello@JobNestly.com</span>
            <span>📞 +1 (800) 555-0199</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="cursor-pointer hover:text-yellow-300">f</span>
            <span className="cursor-pointer hover:text-yellow-300">𝕏</span>
            <span className="cursor-pointer hover:text-yellow-300">in</span>
          </div>
        </div>
      </div>

      {/* Header - Floating Glass Style */}
      <header className="sticky top-0 z-50 mt-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-white/20 px-6 py-3 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-[#7C3AED] rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </div>
              <span className="text-xl font-bold text-[#1a1a2e]">Job<span className="text-[#7C3AED]">Nestly</span></span>
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              <div className="relative" onMouseEnter={() => setHomeDropdownOpen(true)} onMouseLeave={() => setHomeDropdownOpen(false)}>
                <button className="text-[15px] font-medium text-gray-700 hover:text-[#7C3AED] px-3 py-2 relative after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-0 after:h-0.5 after:bg-[#EAB308] after:rounded-full hover:after:w-full after:transition-all after:duration-300 flex items-center gap-1 transition-colors">
                  Home
                  <svg className={`w-3 h-3 transition-transform ${homeDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {homeDropdownOpen && (
                  <div className="absolute top-full left-0 pt-3 z-50">
                    <div className="bg-white rounded-xl shadow-lg border border-gray-100 py-2 min-w-[180px]">
                      <Link href="/" className="block px-4 py-2 text-sm text-gray-700 hover:bg-purple-50 hover:text-[#7C3AED] transition-colors">Home (Default)</Link>
                      <Link href="/home-2" className="block px-4 py-2 text-sm text-gray-700 hover:bg-purple-50 hover:text-[#7C3AED] transition-colors">Home Version 02</Link>
                      <Link href="/home-3" className="block px-4 py-2 text-sm text-[#7C3AED] font-medium bg-purple-50">Home Version 03</Link>
                    </div>
                  </div>
                )}
              </div>
              <Link href="/jobs?theme=v3" className="text-[15px] font-medium text-gray-700 hover:text-[#7C3AED] px-3 py-2 relative after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-0 after:h-0.5 after:bg-[#EAB308] after:rounded-full hover:after:w-full after:transition-all after:duration-300 transition-colors">Find Jobs</Link>
              <Link href="/services?theme=v3" className="text-[15px] font-medium text-gray-700 hover:text-[#7C3AED] px-3 py-2 relative after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-0 after:h-0.5 after:bg-[#EAB308] after:rounded-full hover:after:w-full after:transition-all after:duration-300 transition-colors">Services</Link>
              <Link href="/about?theme=v3" className="text-[15px] font-medium text-gray-700 hover:text-[#7C3AED] px-3 py-2 relative after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-0 after:h-0.5 after:bg-[#EAB308] after:rounded-full hover:after:w-full after:transition-all after:duration-300 transition-colors">About</Link>
              <Link href="/insights?theme=v3" className="text-[15px] font-medium text-gray-700 hover:text-[#7C3AED] px-3 py-2 relative after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-0 after:h-0.5 after:bg-[#EAB308] after:rounded-full hover:after:w-full after:transition-all after:duration-300 transition-colors">Blog</Link>
              <Link href="/contact?theme=v3" className="text-[15px] font-medium text-gray-700 hover:text-[#7C3AED] px-3 py-2 relative after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-0 after:h-0.5 after:bg-[#EAB308] after:rounded-full hover:after:w-full after:transition-all after:duration-300 transition-colors">Contact</Link>
            </nav>

            <div className="flex items-center gap-3">
              <Link href="/register?theme=v3" className="hidden md:inline-flex text-[15px] font-medium text-gray-700 hover:text-[#7C3AED] px-3 py-2 relative after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-0 after:h-0.5 after:bg-[#EAB308] after:rounded-full hover:after:w-full after:transition-all after:duration-300 transition-colors">Login</Link>
              <Link href="/post-job?theme=v3" className="bg-[#7C3AED] text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-[#6D28D9] transition-all shadow-lg shadow-[#7C3AED]/20">
                Become a Seller
              </Link>
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden text-gray-700 p-2 rounded-xl hover:bg-[#7C3AED]/5 transition-all">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white/95 backdrop-blur-md mx-4 mt-2 rounded-2xl shadow-xl border border-gray-100 py-4 px-4">
            <nav className="flex flex-col gap-1">
              <div>
                <button onClick={() => setMobileHomeOpen(!mobileHomeOpen)} className="text-[15px] font-medium text-[#7C3AED] flex items-center gap-1.5 w-full px-4 py-3 rounded-xl bg-[#7C3AED]/5 transition-all">
                  Home
                  <svg className={`w-3 h-3 transition-transform ${mobileHomeOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {mobileHomeOpen && (
                  <div className="ml-4 mt-1 flex flex-col gap-1 border-l-2 border-[#7C3AED]/20 pl-3">
                    <Link href="/" className="text-sm text-gray-600 hover:text-[#7C3AED] py-2">Home (Default)</Link>
                    <Link href="/home-2" className="text-sm text-gray-600 hover:text-[#7C3AED] py-2">Home Version 02</Link>
                    <Link href="/home-3" className="text-sm text-[#7C3AED] font-semibold py-2">Home Version 03</Link>
                  </div>
                )}
              </div>
              <Link href="/jobs?theme=v3" className="text-[15px] font-medium text-gray-700 hover:text-[#7C3AED] px-4 py-3 transition-colors">Find Jobs</Link>
              <Link href="/services?theme=v3" className="text-[15px] font-medium text-gray-700 hover:text-[#7C3AED] px-4 py-3 transition-colors">Services</Link>
              <Link href="/about?theme=v3" className="text-[15px] font-medium text-gray-700 hover:text-[#7C3AED] px-4 py-3 transition-colors">About</Link>
              <Link href="/insights?theme=v3" className="text-[15px] font-medium text-gray-700 hover:text-[#7C3AED] px-4 py-3 transition-colors">Blog</Link>
              <Link href="/contact?theme=v3" className="text-[15px] font-medium text-gray-700 hover:text-[#7C3AED] px-4 py-3 transition-colors">Contact</Link>
              <Link href="/register?theme=v3" className="text-[15px] font-medium text-gray-700 hover:text-[#7C3AED] px-4 py-3 transition-colors">Login</Link>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#7C3AED] via-[#6D28D9] to-[#5B21B6] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-72 h-72 bg-[#EAB308] rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-[#EAB308] rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 pt-40 pb-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block bg-[#EAB308]/20 text-[#EAB308] text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider mb-6">
                #1 Freelance Marketplace
              </span>
              <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
                Find the right <span className="text-[#EAB308]">freelance service</span>, right away
              </h1>
              <p className="text-white/70 text-lg mb-8 max-w-lg">
                Find skilled freelancers for any project. Discover top services and hire the best talent for your needs.
              </p>
              <div className="bg-white rounded-xl p-2 flex flex-col sm:flex-row gap-2 mb-6">
                <div className="flex-1 flex items-center gap-2 px-4">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                  <input type="text" placeholder="Search for any service..." className="w-full py-3 text-sm focus:outline-none" />
                </div>
                <button className="bg-[#7C3AED] text-white px-8 py-3 rounded-lg font-medium hover:bg-[#6D28D9] transition-colors">
                  Search
                </button>
              </div>
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-white/50 text-sm">Top Services:</span>
                {['Graphics', 'Website', 'Logo', 'Development'].map(tag => (
                  <Link key={tag} href="/jobs?theme=v3" className="text-xs bg-white/10 text-white/80 px-3 py-1 rounded-full hover:bg-[#EAB308] hover:text-black transition-colors">{tag}</Link>
                ))}
              </div>
            </div>
            <div className="relative hidden lg:block">
              <div className="relative w-full h-[400px]">
                <Image src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=600&fit=crop" alt="Freelancer" fill className="object-cover rounded-3xl" />
                <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-2xl">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-[#EAB308] rounded-full flex items-center justify-center text-black font-bold">✓</div>
                    <div>
                      <p className="font-bold text-[#1a1a2e]">Project Completed!</p>
                      <p className="text-sm text-gray-500">UI/UX Design · $2,400</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -top-4 -right-4 bg-[#EAB308] text-black rounded-2xl p-4 shadow-2xl">
                  <div className="text-2xl font-bold">4.9★</div>
                  <div className="text-xs">Top Rated</div>
                </div>
              </div>
            </div>
          </div>
          {/* Brand Logos */}
          <div className="mt-16 pt-8 border-t border-white/10">
            <p className="text-white/40 text-sm text-center mb-6">Trusted by leading enterprise organizations and freelancers globally</p>
            <div className="flex items-center justify-center gap-12 flex-wrap opacity-40">
              {['Google', 'Microsoft', 'Amazon', 'Meta', 'Apple', 'Netflix'].map(brand => (
                <span key={brand} className="text-white text-xl font-bold">{brand}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Top Categories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <AnimatedSection>
            <div className="text-center mb-12">
              <span className="bg-[#7C3AED]/10 text-[#7C3AED] text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">Explore</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mt-4">Top Categories</h2>
              <p className="text-gray-500 mt-2">Explore a wide range of services organized by category</p>
            </div>
          </AnimatedSection>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Category Tabs */}
            <div className="lg:col-span-4">
              <div className="bg-gray-50 rounded-2xl p-2">
                {categories.map((cat, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveCategory(i)}
                    className={`w-full flex items-center gap-3 px-5 py-4 rounded-xl text-left transition-all ${activeCategory === i ? 'bg-[#7C3AED] text-white shadow-lg' : 'hover:bg-gray-100 text-gray-700'}`}
                  >
                    <span className="text-xl">{cat.icon}</span>
                    <span className="font-semibold text-sm">{cat.name}</span>
                  </button>
                ))}
              </div>
            </div>
            {/* Subcategories */}
            <div className="lg:col-span-8">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {categories[activeCategory].sub.map((sub, i) => (
                  <AnimatedSection key={i} delay={i * 80}>
                    <Link href="/jobs?theme=v3" className="block bg-gray-50 rounded-xl p-5 hover:bg-[#7C3AED]/5 hover:border-[#7C3AED]/20 border border-transparent transition-all group">
                      <h4 className="font-bold text-[#1a1a2e] group-hover:text-[#7C3AED] transition-colors">{sub}</h4>
                      <p className="text-sm text-gray-500 mt-1">120+ services</p>
                    </Link>
                  </AnimatedSection>
                ))}
              </div>
              <Link href="/jobs?theme=v3" className="inline-flex items-center gap-2 mt-6 text-[#7C3AED] font-semibold hover:underline">
                View All Categories →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <AnimatedSection>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-8">
              <div>
                <span className="bg-[#EAB308]/20 text-[#B45309] text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">Featured</span>
                <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mt-4">Feature Services</h2>
                <p className="text-gray-500 mt-2">Discover our featured services designed to elevate your experience</p>
              </div>
            </div>
          </AnimatedSection>
          {/* Tabs */}
          <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
            {serviceTabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${activeTab === tab ? 'bg-[#7C3AED] text-white' : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'}`}
              >
                {tab}
              </button>
            ))}
          </div>
          {/* Service Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredServices.map((service, i) => (
              <AnimatedSection key={i} delay={i * 80}>
                <Link href="/services?theme=v3" className="block bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl hover:border-[#7C3AED]/20 transition-all group">
                  <div className="relative h-48 bg-gray-100">
                    <Image src={service.image} alt={service.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-xs font-semibold px-3 py-1 rounded-full text-[#7C3AED]">{service.category}</div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-1 mb-2">
                      <span className="text-[#EAB308] text-sm">★</span>
                      <span className="font-bold text-sm">{service.rating}</span>
                      <span className="text-gray-400 text-xs">({service.reviews})</span>
                    </div>
                    <h3 className="font-bold text-[#1a1a2e] mb-3 group-hover:text-[#7C3AED] transition-colors line-clamp-2">{service.title}</h3>
                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-[#7C3AED] rounded-full flex items-center justify-center text-white text-xs font-bold">{service.seller[0]}</div>
                        <span className="text-sm text-gray-600">{service.seller}</span>
                      </div>
                      <span className="text-[#7C3AED] font-bold">From ${service.price}</span>
                    </div>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
          <AnimatedSection delay={400}>
            <div className="text-center mt-10">
              <Link href="/services?theme=v3" className="inline-flex items-center gap-2 bg-[#7C3AED] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#6D28D9] transition-colors">
                Browse All Services →
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="bg-[#7C3AED]/10 text-[#7C3AED] text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">Process</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mt-4">How It Works For Employers</h2>
              <p className="text-gray-500 mt-2">Recruitment made easy in 4 simple steps</p>
            </div>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { num: '01', title: 'Post Your Job', desc: 'Create a job listing with details like requirements and budget.', icon: '📋' },
              { num: '02', title: 'Review Applicants', desc: 'Receive and evaluate applications from qualified freelancers.', icon: '👥' },
              { num: '03', title: 'Choose a Freelancer', desc: 'Conduct interviews or discussions to choose the best candidate.', icon: '🎯' },
              { num: '04', title: 'Manage the Project', desc: 'Collaborate with the selected freelancer to complete the project.', icon: '🚀' },
            ].map((step, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <div className="text-center relative">
                  <div className="w-16 h-16 bg-[#7C3AED]/10 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-5">{step.icon}</div>
                  <div className="text-[#EAB308] text-sm font-bold mb-2">Step {step.num}</div>
                  <h3 className="text-lg font-bold text-[#1a1a2e] mb-2">{step.title}</h3>
                  <p className="text-gray-500 text-sm">{step.desc}</p>
                  {i < 3 && <div className="hidden lg:block absolute top-8 -right-4 w-8 text-gray-300">→</div>}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us + Stats */}
      <section className="py-20 bg-[#7C3AED]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <span className="text-[#EAB308] text-sm font-bold uppercase tracking-wider">Why Choose Us</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mt-3 mb-6">The best choice for your freelance needs</h2>
              <div className="space-y-6">
                {[
                  { title: 'Stick to your budget', desc: 'Reduce your time-to-hire by up to 75% and free up headspace for other priorities.' },
                  { title: 'Get quality work done quickly', desc: 'Hand your project over to a talented freelancer in minutes, get long-lasting results.' },
                  { title: 'Support On 24/7', desc: 'Our round-the-clock support team is available to help anytime, anywhere.' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-10 h-10 bg-[#EAB308] rounded-lg flex items-center justify-center text-black font-bold flex-shrink-0 text-sm">{i + 1}</div>
                    <div>
                      <h3 className="text-white font-bold mb-1">{item.title}</h3>
                      <p className="text-white/60 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
            <AnimatedSection delay={200}>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { value: '2.5M+', label: 'Jobs Available' },
                  { value: '177K+', label: 'New Jobs This Week' },
                  { value: '298K+', label: 'Companies Hiring' },
                  { value: '5M+', label: 'Total Freelancers' },
                ].map((stat, i) => (
                  <div key={i} className="bg-white/10 rounded-2xl p-6 text-center backdrop-blur-sm">
                    <div className="text-3xl font-bold text-[#EAB308]">{stat.value}</div>
                    <div className="text-white/70 text-sm mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Latest Projects */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <AnimatedSection>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
              <div>
                <span className="bg-[#EAB308]/20 text-[#B45309] text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">Projects</span>
                <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mt-4">Latest Projects</h2>
                <p className="text-gray-500 mt-2">Discover our latest projects with cutting-edge features</p>
              </div>
              <Link href="/jobs?theme=v3" className="text-[#7C3AED] font-semibold hover:underline mt-4 md:mt-0">View All Projects →</Link>
            </div>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {latestProjects.map((project, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <Link href="/jobs/job-detail" className="block bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-lg hover:border-[#7C3AED]/20 transition-all group">
                  <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
                    <span>{project.time}</span>
                    <span>·</span>
                    <span>📍 {project.location}</span>
                    <span>·</span>
                    <span className="text-[#7C3AED] font-semibold">{project.budget} spent</span>
                  </div>
                  <h3 className="font-bold text-[#1a1a2e] mb-3 group-hover:text-[#7C3AED] transition-colors">{project.title}</h3>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full">{tag}</span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <span className="text-sm text-gray-500">Proposals: {project.proposals}</span>
                    <span className="text-sm text-[#7C3AED] font-semibold group-hover:underline">Apply Now →</span>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <AnimatedSection>
            <div className="text-center mb-12">
              <span className="bg-[#7C3AED]/10 text-[#7C3AED] text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">Testimonials</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mt-4">What Our Clients Say</h2>
            </div>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <AnimatedSection key={i} delay={i * 150}>
                <div className="bg-white rounded-2xl p-8 shadow-sm h-full relative">
                  <div className="text-5xl text-[#7C3AED]/10 absolute top-4 right-6">&ldquo;</div>
                  <p className="text-gray-600 italic mb-6 relative z-10">{t.text}</p>
                  <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                    <div className="w-12 h-12 bg-[#7C3AED] rounded-full flex items-center justify-center text-white font-bold">{t.avatar}</div>
                    <div>
                      <p className="font-bold text-[#1a1a2e] text-sm">{t.name}</p>
                      <p className="text-xs text-gray-500">{t.role}</p>
                    </div>
                    <div className="ml-auto text-[#EAB308]">★★★★★</div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Blog */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <AnimatedSection>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
              <div>
                <span className="bg-[#EAB308]/20 text-[#B45309] text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">Blog</span>
                <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mt-4">Guide To Help You Grow</h2>
              </div>
              <Link href="/insights?theme=v3" className="text-[#7C3AED] font-semibold hover:underline mt-4 md:mt-0">View All Posts →</Link>
            </div>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogPosts.map((post, i) => (
              <AnimatedSection key={i} delay={i * 150}>
                <Link href="/insights/insight-detail" className="block group">
                  <div className="relative h-48 rounded-2xl overflow-hidden mb-4">
                    <Image src={post.image} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-3 left-3 bg-[#7C3AED] text-white text-xs px-3 py-1 rounded-full">{post.category}</div>
                  </div>
                  <p className="text-xs text-gray-400 mb-2">{post.date}</p>
                  <h3 className="font-bold text-[#1a1a2e] group-hover:text-[#7C3AED] transition-colors">{post.title}</h3>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-[#1a1a2e]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] rounded-3xl p-12 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#EAB308] rounded-full blur-3xl opacity-20"></div>
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Embrace Independence</h2>
              <p className="text-white/70 mb-8 max-w-lg mx-auto">Start your freelance journey now. Connect with clients in minutes and grow your career.</p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/post-job?theme=v3" className="bg-[#EAB308] text-black px-8 py-3 rounded-lg font-bold hover:bg-[#D4A017] transition-colors">
                  Become A Seller
                </Link>
                <Link href="/jobs?theme=v3" className="border-2 border-white/30 text-white px-8 py-3 rounded-lg font-semibold hover:border-white/60 transition-colors">
                  Browse Jobs
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1a1a2e] text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 bg-[#7C3AED] rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                  </svg>
                </div>
                <span className="text-xl font-bold">Job<span className="text-[#EAB308]">Nestly</span></span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
                Connecting top talent with trusted employers across the United States. Your career journey starts here.
              </p>
              <div className="flex gap-3">
                {['f', '𝕏', 'in', '✉'].map((icon, i) => (
                  <span key={i} className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-gray-400 hover:bg-[#7C3AED] hover:text-white transition-all cursor-pointer">{icon}</span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-5">Categories</h4>
              <ul className="space-y-3">
                {['Graphics & Design', 'Digital Marketing', 'Writing & Translation', 'Video & Animation', 'Music & Audio', 'Programming & Tech'].map(item => (
                  <li key={item}><Link href="/jobs?theme=v3" className="text-gray-400 text-sm hover:text-white transition-colors">{item}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-5">For Candidates</h4>
              <ul className="space-y-3">
                {['Browse Jobs', 'Dashboard', 'Job Alerts', 'Saved Jobs', 'Applied Jobs', 'My Proposals'].map(item => (
                  <li key={item}><Link href="/jobs?theme=v3" className="text-gray-400 text-sm hover:text-white transition-colors">{item}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-5">Support</h4>
              <ul className="space-y-3">
                {['Help & Support', 'Selling On Platform', 'Buying On Platform', 'FAQs', 'Contact Us', 'Terms of Service'].map(item => (
                  <li key={item}><Link href="/contact?theme=v3" className="text-gray-400 text-sm hover:text-white transition-colors">{item}</Link></li>
                ))}
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-gray-500">&copy; 2026 JobNestly. All rights reserved.</div>
            <div className="flex gap-6 text-sm text-gray-500">
              <Link href="/privacy?theme=v3" className="hover:text-white">Privacy Policy</Link>
              <Link href="/terms?theme=v3" className="hover:text-white">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
      <BackToTop />
    </div>
  );
}
