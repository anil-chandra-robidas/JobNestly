'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import InnerLayout from '@/components/InnerLayout';
import Link from 'next/link';

const allJobs = [
  { id: 1, company: 'Google', logo: 'G', title: 'Senior Android Developer', location: 'Mountain View, CA', type: 'Full-time', salary: '$120K - $150K', color: 'bg-red-500', desc: 'Build high-performance mobile experiences with a product-driven engineering team.', posted: '2 hours ago', applicants: 24, featured: true, level: 'Senior' },
  { id: 2, company: 'Slack', logo: 'S', title: 'Product Designer', location: 'San Francisco, CA', type: 'Remote', salary: '$90K - $120K', color: 'bg-purple-500', desc: 'Design collaboration products used daily by fast-growing teams.', posted: '5 hours ago', applicants: 18, featured: true, level: 'Mid-Senior' },
  { id: 3, company: 'Meta', logo: 'M', title: 'Backend Engineer', location: 'Menlo Park, CA', type: 'Full-time', salary: '$140K - $180K', color: 'bg-blue-500', desc: 'Scale resilient backend systems powering global user experiences.', posted: '1 day ago', applicants: 42, featured: false, level: 'Senior' },
  { id: 4, company: 'Apple', logo: 'A', title: 'UI/UX Researcher', location: 'Cupertino, CA', type: 'Contract', salary: '$110K - $130K', color: 'bg-gray-800', desc: 'Lead user research that informs the next generation of product decisions.', posted: '1 day ago', applicants: 31, featured: false, level: 'Mid-Senior' },
  { id: 5, company: 'Netflix', logo: 'N', title: 'Content Strategist', location: 'Los Angeles, CA', type: 'Full-time', salary: '$100K - $140K', color: 'bg-red-600', desc: 'Create compelling narratives that drive engagement for our streaming platform.', posted: '2 days ago', applicants: 15, featured: false, level: 'Mid' },
  { id: 6, company: 'Amazon', logo: 'A', title: 'Cloud Architect', location: 'Seattle, WA', type: 'Full-time', salary: '$150K - $200K', color: 'bg-orange-500', desc: 'Design scalable cloud solutions for the world\'s largest e-commerce platform.', posted: '3 days ago', applicants: 56, featured: true, level: 'Senior' },
  { id: 7, company: 'Tesla', logo: 'T', title: 'Embedded Systems Engineer', location: 'Austin, TX', type: 'Full-time', salary: '$130K - $170K', color: 'bg-red-500', desc: 'Develop hardware and software that powers the future of electric vehicles.', posted: '3 days ago', applicants: 28, featured: false, level: 'Senior' },
  { id: 8, company: 'Spotify', logo: 'S', title: 'Data Analyst', location: 'Stockholm, Sweden', type: 'Part-time', salary: '$80K - $110K', color: 'bg-green-500', desc: 'Analyze listener data to improve personalization for millions of music fans.', posted: '4 days ago', applicants: 12, featured: false, level: 'Junior' },
  { id: 9, company: 'Adobe', logo: 'A', title: 'Senior UI Designer', location: 'San Jose, CA', type: 'Full-time', salary: '$130K - $160K', color: 'bg-red-600', desc: 'Lead product design for tools used by global creative teams.', posted: '5 days ago', applicants: 37, featured: false, level: 'Senior' },
  { id: 10, company: 'Microsoft', logo: 'M', title: 'Software Engineer II', location: 'Redmond, WA', type: 'Remote', salary: '$110K - $145K', color: 'bg-green-600', desc: 'Build scalable cloud services on a high-impact engineering team.', posted: '1 week ago', applicants: 63, featured: true, level: 'Mid' },
  { id: 11, company: 'Oracle', logo: 'O', title: 'Database Administrator', location: 'Austin, TX', type: 'Full-time', salary: '$95K - $125K', color: 'bg-red-500', desc: 'Manage mission-critical databases with performance and uptime in focus.', posted: '1 week ago', applicants: 19, featured: false, level: 'Mid' },
  { id: 12, company: 'Figma', logo: 'F', title: 'Product Manager', location: 'San Francisco, CA', type: 'Full-time', salary: '$140K - $180K', color: 'bg-purple-600', desc: 'Drive product strategy for collaboration tools used across industries.', posted: '1 week ago', applicants: 45, featured: false, level: 'Senior' },
];

const categories = [
  { name: 'All', icon: '📋', count: 12 },
  { name: 'Development', icon: '💻', count: 5 },
  { name: 'Design', icon: '🎨', count: 3 },
  { name: 'Marketing', icon: '📈', count: 2 },
  { name: 'Finance', icon: '💰', count: 1 },
  { name: 'Data', icon: '📊', count: 1 },
];

const types = ['All', 'Full-time', 'Part-time', 'Remote', 'Contract'];
const levels = ['All', 'Junior', 'Mid', 'Mid-Senior', 'Senior'];
const locations = ['All Locations', 'California', 'Washington', 'Texas', 'New York', 'Remote'];

export default function JobsPage() {
  return <Suspense fallback={null}><JobsPageInner /></Suspense>;
}

function JobsPageInner() {
  const searchParams = useSearchParams();
  const theme = (searchParams.get('theme') as 'v1' | 'v2' | 'v3') || 'v1';
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [type, setType] = useState('All');
  const [level, setLevel] = useState('All');
  const [location, setLocation] = useState('All Locations');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredJobs = allJobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(search.toLowerCase()) || job.company.toLowerCase().includes(search.toLowerCase());
    const matchesType = type === 'All' || job.type === type;
    const matchesLevel = level === 'All' || job.level === level;
    const matchesLocation = location === 'All Locations' || job.location.includes(location.replace('All Locations', ''));
    return matchesSearch && matchesType && matchesLevel && matchesLocation;
  });

  const featuredJobs = filteredJobs.filter(j => j.featured);
  const regularJobs = filteredJobs.filter(j => !j.featured);

  return (
    <InnerLayout title="Find Your Dream Job" subtitle="Browse thousands of verified opportunities from top employers across the U.S." theme={theme}>
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          {/* Search Bar */}
          <div className="bg-white rounded-2xl shadow-xl p-3 mb-8 -mt-16 relative z-10 border border-gray-100">
            <div className="flex flex-col md:flex-row gap-3">
              <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-xl">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                <input
                  type="text"
                  placeholder="Job title, keyword, or company..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-transparent text-sm focus:outline-none"
                />
              </div>
              <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-xl md:w-48">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                <select value={location} onChange={(e) => setLocation(e.target.value)} className="w-full bg-transparent text-sm focus:outline-none appearance-none cursor-pointer">
                  {locations.map(l => <option key={l}>{l}</option>)}
                </select>
              </div>
              <button className="bg-[#5B4FD6] text-white px-8 py-3 rounded-xl font-semibold hover:bg-[#4A3FC5] transition-colors whitespace-nowrap">
                Search Jobs
              </button>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex gap-3 mb-8 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map(cat => (
              <button
                key={cat.name}
                onClick={() => setCategory(cat.name)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${category === cat.name ? 'bg-[#5B4FD6] text-white shadow-lg shadow-[#5B4FD6]/25' : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'}`}
              >
                <span>{cat.icon}</span>
                {cat.name}
                <span className={`text-xs px-1.5 py-0.5 rounded-full ${category === cat.name ? 'bg-white/20' : 'bg-gray-100'}`}>{cat.count}</span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Filters */}
            <div className="lg:col-span-1 space-y-6">
              {/* Job Type */}
              <div className="bg-white rounded-xl border border-gray-100 p-5">
                <h3 className="font-bold text-[#1a1a2e] mb-4">Job Type</h3>
                <div className="space-y-2">
                  {types.map(t => (
                    <button
                      key={t}
                      onClick={() => setType(t)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${type === t ? 'bg-[#5B4FD6]/10 text-[#5B4FD6] font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Experience Level */}
              <div className="bg-white rounded-xl border border-gray-100 p-5">
                <h3 className="font-bold text-[#1a1a2e] mb-4">Experience Level</h3>
                <div className="space-y-2">
                  {levels.map(l => (
                    <button
                      key={l}
                      onClick={() => setLevel(l)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${level === l ? 'bg-[#5B4FD6]/10 text-[#5B4FD6] font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </div>

              {/* Salary Range */}
              <div className="bg-white rounded-xl border border-gray-100 p-5">
                <h3 className="font-bold text-[#1a1a2e] mb-4">Salary Range</h3>
                <div className="space-y-3">
                  <input type="range" min="0" max="200" className="w-full accent-[#5B4FD6]" />
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>$0K</span>
                    <span>$200K+</span>
                  </div>
                </div>
              </div>

              {/* Clear Filters */}
              <button
                onClick={() => { setSearch(''); setCategory('All'); setType('All'); setLevel('All'); setLocation('All Locations'); }}
                className="w-full py-3 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
              >
                Clear All Filters
              </button>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              {/* Results Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-gray-600">
                    Showing <span className="font-bold text-[#1a1a2e]">{filteredJobs.length}</span> jobs
                    {search && <span> for &ldquo;<span className="text-[#5B4FD6]">{search}</span>&rdquo;</span>}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => setView('grid')} className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${view === 'grid' ? 'bg-[#5B4FD6] text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
                  </button>
                  <button onClick={() => setView('list')} className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${view === 'list' ? 'bg-[#5B4FD6] text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                  </button>
                </div>
              </div>

              {/* Featured Jobs */}
              {featuredJobs.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-sm font-bold text-[#5B4FD6] uppercase tracking-wider mb-4 flex items-center gap-2">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                    Featured Jobs
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {featuredJobs.map(job => (
                      <Link key={job.id} href="/jobs/job-detail" className="group block bg-gradient-to-br from-[#5B4FD6] to-[#4A3FC5] rounded-2xl p-6 text-white hover:shadow-xl hover:shadow-[#5B4FD6]/20 transition-all relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                        <div className="relative z-10">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center gap-3">
                              <div className={`w-12 h-12 ${job.color} rounded-xl flex items-center justify-center text-white font-bold text-lg`}>{job.logo}</div>
                              <div>
                                <h3 className="font-bold text-lg">{job.title}</h3>
                                <p className="text-white/70 text-sm">{job.company}</p>
                              </div>
                            </div>
                            <span className="text-xs bg-white/20 px-2.5 py-1 rounded-full">{job.type}</span>
                          </div>
                          <p className="text-white/60 text-sm mb-4 line-clamp-1">{job.desc}</p>
                          <div className="flex items-center justify-between">
                            <span className="font-bold">{job.salary}</span>
                            <span className="text-sm text-white/70">{job.posted}</span>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Job List / Grid */}
              {view === 'grid' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {regularJobs.map(job => (
                    <Link key={job.id} href="/jobs/job-detail" className="group block bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-lg hover:border-[#5B4FD6]/20 transition-all">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-12 h-12 ${job.color} rounded-xl flex items-center justify-center text-white font-bold text-lg`}>{job.logo}</div>
                          <div>
                            <h3 className="font-bold text-[#1a1a2e] group-hover:text-[#5B4FD6] transition-colors">{job.title}</h3>
                            <p className="text-sm text-gray-500">{job.company}</p>
                          </div>
                        </div>
                        <button className="text-gray-300 hover:text-red-400 transition-colors">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                        </button>
                      </div>
                      <p className="text-sm text-gray-600 mb-4 line-clamp-2">{job.desc}</p>
                      <div className="flex flex-wrap items-center gap-2 mb-4">
                        <span className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full flex items-center gap-1">
                          📍 {job.location}
                        </span>
                        <span className={`text-xs px-2.5 py-1 rounded-full ${job.type === 'Remote' ? 'bg-green-100 text-green-700' : job.type === 'Contract' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'}`}>
                          {job.type}
                        </span>
                        <span className="text-xs bg-purple-100 text-purple-700 px-2.5 py-1 rounded-full">{job.level}</span>
                      </div>
                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <div>
                          <span className="text-[#5B4FD6] font-bold">{job.salary}</span>
                          <span className="text-gray-400 text-xs ml-1">/year</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-xs text-gray-400">{job.applicants} applicants</span>
                          <span className="text-sm text-[#5B4FD6] font-medium group-hover:underline">Apply →</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="space-y-3">
                  {regularJobs.map(job => (
                    <Link key={job.id} href="/jobs/job-detail" className="group flex items-center gap-6 bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-lg hover:border-[#5B4FD6]/20 transition-all">
                      <div className={`w-14 h-14 ${job.color} rounded-xl flex items-center justify-center text-white font-bold text-xl flex-shrink-0`}>{job.logo}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-bold text-[#1a1a2e] group-hover:text-[#5B4FD6] transition-colors">{job.title}</h3>
                            <p className="text-sm text-gray-500">{job.company} · {job.location}</p>
                          </div>
                          <span className="text-[#5B4FD6] font-bold whitespace-nowrap">{job.salary}</span>
                        </div>
                        <div className="flex items-center gap-2 mt-2">
                          <span className={`text-xs px-2.5 py-1 rounded-full ${job.type === 'Remote' ? 'bg-green-100 text-green-700' : job.type === 'Contract' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'}`}>{job.type}</span>
                          <span className="text-xs bg-purple-100 text-purple-700 px-2.5 py-1 rounded-full">{job.level}</span>
                          <span className="text-xs text-gray-400 ml-auto">{job.posted}</span>
                        </div>
                      </div>
                      <span className="text-sm text-[#5B4FD6] font-medium group-hover:underline whitespace-nowrap hidden sm:block">Apply →</span>
                    </Link>
                  ))}
                </div>
              )}

              {/* Empty State */}
              {filteredJobs.length === 0 && (
                <div className="text-center py-16">
                  <div className="text-6xl mb-4">🔍</div>
                  <h3 className="text-xl font-bold text-[#1a1a2e] mb-2">No jobs found</h3>
                  <p className="text-gray-500 mb-6">Try adjusting your filters or search terms</p>
                  <button onClick={() => { setSearch(''); setCategory('All'); setType('All'); setLevel('All'); setLocation('All Locations'); }} className="bg-[#5B4FD6] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#4A3FC5] transition-colors">
                    Clear Filters
                  </button>
                </div>
              )}

              {/* Pagination */}
              {filteredJobs.length > 0 && (
                <div className="flex items-center justify-between mt-10 pt-6 border-t border-gray-100">
                  <p className="text-sm text-gray-500">Page {currentPage} of 3</p>
                  <div className="flex items-center gap-2">
                    <button className="w-10 h-10 bg-gray-100 text-gray-500 rounded-lg font-medium hover:bg-gray-200 transition-colors flex items-center justify-center">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                    </button>
                    {[1, 2, 3].map(p => (
                      <button key={p} onClick={() => setCurrentPage(p)} className={`w-10 h-10 rounded-lg font-medium transition-colors ${currentPage === p ? 'bg-[#5B4FD6] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>{p}</button>
                    ))}
                    <button className="w-10 h-10 bg-gray-100 text-gray-500 rounded-lg font-medium hover:bg-gray-200 transition-colors flex items-center justify-center">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </InnerLayout>
  );
}
