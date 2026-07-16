'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import InnerLayout from '@/components/InnerLayout';
import Link from 'next/link';

const relatedJobs = [
  { id: 1, company: 'Meta', logo: 'M', title: 'Backend Engineer', location: 'Menlo Park, CA', type: 'Full-time', salary: '$140K - $180K', color: 'bg-blue-500' },
  { id: 2, company: 'Apple', logo: 'A', title: 'UI/UX Researcher', location: 'Cupertino, CA', type: 'Contract', salary: '$110K - $130K', color: 'bg-gray-800' },
  { id: 3, company: 'Amazon', logo: 'A', title: 'Cloud Architect', location: 'Seattle, WA', type: 'Full-time', salary: '$150K - $200K', color: 'bg-orange-500' },
  { id: 4, company: 'Microsoft', logo: 'M', title: 'Software Engineer', location: 'Redmond, WA', type: 'Remote', salary: '$110K - $145K', color: 'bg-green-600' },
];

const skills = ['Kotlin', 'Java', 'Android SDK', 'REST APIs', 'Git', 'CI/CD', 'Unit Testing', 'Jetpack Compose', 'Firebase', 'Agile'];

const companyInfo = {
  name: 'Google', logo: 'G', color: 'bg-red-500',
  industry: 'Technology', size: '10,000+ employees', founded: '1998',
  website: 'google.com', headquarters: 'Mountain View, CA',
  about: 'Google is a multinational technology company specializing in Internet-related services and products.',
};

export default function JobDetailPage() {
  return <Suspense fallback={null}><JobDetailPageInner /></Suspense>;
}

function JobDetailPageInner() {
  const searchParams = useSearchParams();
  const theme = (searchParams.get('theme') as 'v1' | 'v2' | 'v3') || 'v1';
  const [activeTab, setActiveTab] = useState('overview');
  const [showApply, setShowApply] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <InnerLayout title="" subtitle="" theme={theme}>
      {/* Job Header */}
      <section className="bg-gradient-to-br from-[#5B4FD6] via-[#4A3FC5] to-[#3D33B0] py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center text-3xl font-bold shadow-lg flex-shrink-0">
              {companyInfo.logo}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full font-medium">Featured</span>
                <span className="bg-[#10B981] text-white text-xs px-3 py-1 rounded-full font-medium">Verified</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Senior Android Developer</h1>
              <div className="flex flex-wrap items-center gap-4 text-white/80 text-sm">
                <span className="flex items-center gap-1">🏢 Google</span>
                <span className="flex items-center gap-1">📍 Mountain View, CA</span>
                <span className="flex items-center gap-1">⏰ Full-time</span>
                <span className="flex items-center gap-1">💰 $120K - $150K</span>
              </div>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setSaved(!saved)} className={`px-6 py-3 rounded-xl font-semibold transition-all ${saved ? 'bg-white text-[#5B4FD6]' : 'bg-white/10 text-white border border-white/30 hover:bg-white/20'}`}>
                {saved ? '♥ Saved' : '♡ Save'}
              </button>
              <button onClick={() => setShowApply(!showApply)} className="bg-white text-[#5B4FD6] px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors">
                Apply Now →
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Tabs */}
              <div className="bg-white rounded-2xl border border-gray-100 p-1 flex gap-1">
                {[
                  { id: 'overview', label: 'Overview' },
                  { id: 'company', label: 'Company' },
                  { id: 'reviews', label: 'Reviews' },
                ].map(tab => (
                  <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex-1 py-3 rounded-xl text-sm font-semibold transition-all ${activeTab === tab.id ? 'bg-[#5B4FD6] text-white' : 'text-gray-600 hover:bg-gray-50'}`}>
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Overview Tab */}
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  {/* Job Description */}
                  <div className="bg-white rounded-2xl border border-gray-100 p-8">
                    <h2 className="text-xl font-bold text-[#1a1a2e] mb-4">About the Role</h2>
                    <p className="text-gray-600 leading-relaxed mb-6">
                      We&apos;re looking for a Senior Android Developer to join our mobile team and help build the next generation of Google&apos;s Android applications. You&apos;ll work on products used by billions of people worldwide, collaborating with cross-functional teams to deliver exceptional user experiences.
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                      This role offers the opportunity to work on challenging technical problems at scale, with a team that values innovation, collaboration, and continuous learning. You&apos;ll have a direct impact on products used by billions of people around the world.
                    </p>
                  </div>

                  {/* Responsibilities */}
                  <div className="bg-white rounded-2xl border border-gray-100 p-8">
                    <h2 className="text-xl font-bold text-[#1a1a2e] mb-4">Responsibilities</h2>
                    <ul className="space-y-3">
                      {[
                        'Design and build advanced applications for the Android platform',
                        'Collaborate with cross-functional teams to define, design, and ship new features',
                        'Work with outside data sources and APIs',
                        'Unit-test code for robustness, including edge cases, usability, and general reliability',
                        'Work on bug fixing and improving application performance',
                        'Continuously discover, evaluate, and implement new technologies to maximize development efficiency',
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <div className="w-5 h-5 bg-[#10B981]/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <svg className="w-3 h-3 text-[#10B981]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                          </div>
                          <span className="text-gray-600">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Requirements */}
                  <div className="bg-white rounded-2xl border border-gray-100 p-8">
                    <h2 className="text-xl font-bold text-[#1a1a2e] mb-4">Requirements</h2>
                    <ul className="space-y-3">
                      {[
                        '5+ years of Android development experience',
                        'Strong knowledge of Android SDK, different versions of Android, and how to deal with different screen sizes',
                        'Familiarity with cloud message APIs and push notifications',
                        'Understanding of code versioning tools such as Git',
                        'Experience with offline storage, threading, and performance tuning',
                        'BS/MS degree in Computer Science, Engineering, or equivalent practical experience',
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <div className="w-5 h-5 bg-[#5B4FD6]/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <span className="w-1.5 h-1.5 bg-[#5B4FD6] rounded-full"></span>
                          </div>
                          <span className="text-gray-600">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Skills */}
                  <div className="bg-white rounded-2xl border border-gray-100 p-8">
                    <h2 className="text-xl font-bold text-[#1a1a2e] mb-4">Required Skills</h2>
                    <div className="flex flex-wrap gap-2">
                      {skills.map((skill, i) => (
                        <span key={i} className="bg-[#5B4FD6]/10 text-[#5B4FD6] px-4 py-2 rounded-xl text-sm font-medium hover:bg-[#5B4FD6] hover:text-white transition-colors cursor-pointer">{skill}</span>
                      ))}
                    </div>
                  </div>

                  {/* Benefits */}
                  <div className="bg-white rounded-2xl border border-gray-100 p-8">
                    <h2 className="text-xl font-bold text-[#1a1a2e] mb-4">Benefits & Perks</h2>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { icon: '💰', title: 'Competitive Salary', desc: '$120K - $150K + equity' },
                        { icon: '🏥', title: 'Health Insurance', desc: 'Medical, dental, vision' },
                        { icon: '📈', title: '401(k) Match', desc: 'Company matches up to 6%' },
                        { icon: '🏖️', title: 'Unlimited PTO', desc: 'Flexible time off policy' },
                        { icon: '🏠', title: 'Remote Friendly', desc: 'Work from anywhere' },
                        { icon: '📚', title: 'Learning Budget', desc: '$5K annual education fund' },
                      ].map((benefit, i) => (
                        <div key={i} className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
                          <span className="text-2xl">{benefit.icon}</span>
                          <div>
                            <h4 className="font-semibold text-[#1a1a2e] text-sm">{benefit.title}</h4>
                            <p className="text-xs text-gray-500">{benefit.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Company Tab */}
              {activeTab === 'company' && (
                <div className="bg-white rounded-2xl border border-gray-100 p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`w-16 h-16 ${companyInfo.color} rounded-2xl flex items-center justify-center text-white font-bold text-2xl`}>{companyInfo.logo}</div>
                    <div>
                      <h2 className="text-2xl font-bold text-[#1a1a2e]">{companyInfo.name}</h2>
                      <p className="text-gray-500">{companyInfo.industry}</p>
                    </div>
                  </div>
                  <p className="text-gray-600 leading-relaxed mb-6">{companyInfo.about}</p>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {[
                      { label: 'Industry', value: companyInfo.industry },
                      { label: 'Company Size', value: companyInfo.size },
                      { label: 'Founded', value: companyInfo.founded },
                      { label: 'Headquarters', value: companyInfo.headquarters },
                      { label: 'Website', value: companyInfo.website },
                    ].map((item, i) => (
                      <div key={i} className="bg-gray-50 rounded-xl p-4">
                        <div className="text-xs text-gray-500 mb-1">{item.label}</div>
                        <div className="font-medium text-[#1a1a2e]">{item.value}</div>
                      </div>
                    ))}
                  </div>
                  <a href={`https://${companyInfo.website}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[#5B4FD6] font-semibold hover:underline">
                    Visit Website <span>→</span>
                  </a>
                </div>
              )}

              {/* Reviews Tab */}
              {activeTab === 'reviews' && (
                <div className="space-y-4">
                  {[
                    { name: 'Alex Johnson', role: 'Senior Engineer', rating: 5, text: 'Amazing company culture and great work-life balance. The engineering team is top-notch and there is always something new to learn.', date: '2 weeks ago' },
                    { name: 'Maria Garcia', role: 'Product Manager', rating: 4, text: 'Great place to work with excellent benefits. The only downside is the bureaucracy that comes with a large organization.', date: '1 month ago' },
                    { name: 'David Kim', role: 'Software Engineer', rating: 5, text: 'Best career decision I ever made. The mentorship program is incredible and the projects are truly impactful.', date: '2 months ago' },
                  ].map((review, i) => (
                    <div key={i} className="bg-white rounded-2xl border border-gray-100 p-6">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-[#5B4FD6] rounded-full flex items-center justify-center text-white font-bold text-sm">{review.name.split(' ').map(n => n[0]).join('')}</div>
                          <div>
                            <h4 className="font-bold text-[#1a1a2e] text-sm">{review.name}</h4>
                            <p className="text-xs text-gray-500">{review.role}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          {[1,2,3,4,5].map(s => <svg key={s} className={`w-4 h-4 ${s <= review.rating ? 'text-yellow-400' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>)}
                        </div>
                      </div>
                      <p className="text-gray-600 text-sm">{review.text}</p>
                      <p className="text-xs text-gray-400 mt-3">{review.date}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Apply Form */}
              {showApply && (
                <div className="bg-white rounded-2xl border border-gray-100 p-8">
                  <h2 className="text-xl font-bold text-[#1a1a2e] mb-1">Apply for this Position</h2>
                  <p className="text-gray-500 text-sm mb-6">Submit your application and we&apos;ll get back to you within 48 hours.</p>
                  <form className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name *</label>
                        <input type="text" placeholder="John Doe" className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5B4FD6]" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Email *</label>
                        <input type="email" placeholder="john@example.com" className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5B4FD6]" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Resume/CV *</label>
                      <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:border-[#5B4FD6]/50 transition-colors cursor-pointer">
                        <svg className="w-8 h-8 text-gray-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
                        <p className="text-sm text-gray-600">Drag & drop or <span className="text-[#5B4FD6] font-medium">browse files</span></p>
                        <p className="text-xs text-gray-400 mt-1">PDF, DOC up to 10MB</p>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Cover Letter</label>
                      <textarea placeholder="Tell us why you're a great fit for this role..." rows={4} className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5B4FD6] resize-none"></textarea>
                    </div>
                    <div className="flex gap-3">
                      <button type="submit" className="flex-1 bg-[#5B4FD6] text-white py-3 rounded-xl font-semibold hover:bg-[#4A3FC5] transition-colors">Submit Application</button>
                      <button type="button" onClick={() => setShowApply(false)} className="px-6 py-3 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">Cancel</button>
                    </div>
                  </form>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Job Summary Card */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6 sticky top-24">
                <h3 className="font-bold text-[#1a1a2e] mb-4">Job Summary</h3>
                <div className="space-y-4">
                  {[
                    { icon: '💰', label: 'Salary', value: '$120K - $150K', highlight: true },
                    { icon: '📍', label: 'Location', value: 'Mountain View, CA' },
                    { icon: '⏰', label: 'Job Type', value: 'Full-time' },
                    { icon: '📅', label: 'Posted', value: '2 days ago' },
                    { icon: '👥', label: 'Applicants', value: '24 applicants' },
                    { icon: '🏷️', label: 'Experience', value: '5+ years' },
                    { icon: '🏢', label: 'Company Size', value: '10,000+' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <span className="text-lg">{item.icon}</span>
                      <div className="flex-1">
                        <div className="text-xs text-gray-500">{item.label}</div>
                        <div className={`font-medium text-sm ${item.highlight ? 'text-[#5B4FD6]' : 'text-[#1a1a2e]'}`}>{item.value}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 space-y-3">
                  <button onClick={() => setShowApply(!showApply)} className="w-full bg-[#5B4FD6] text-white py-3 rounded-xl font-semibold hover:bg-[#4A3FC5] transition-colors">
                    Apply Now
                  </button>
                  <button onClick={() => setSaved(!saved)} className={`w-full py-3 rounded-xl font-semibold transition-all ${saved ? 'bg-[#5B4FD6]/10 text-[#5B4FD6] border border-[#5B4FD6]/30' : 'border-2 border-[#5B4FD6] text-[#5B4FD6] hover:bg-[#5B4FD6] hover:text-white'}`}>
                    {saved ? '♥ Saved' : '♡ Save Job'}
                  </button>
                </div>

                {/* Share */}
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <h4 className="text-sm font-semibold text-[#1a1a2e] mb-3">Share this job</h4>
                  <div className="flex gap-2">
                    {['🔗', 'f', '𝕏', 'in'].map((icon, i) => (
                      <button key={i} className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-gray-500 hover:bg-[#5B4FD6] hover:text-white transition-all text-sm">{icon}</button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Company Card */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-12 h-12 ${companyInfo.color} rounded-xl flex items-center justify-center text-white font-bold`}>{companyInfo.logo}</div>
                  <div>
                    <h3 className="font-bold text-[#1a1a2e]">{companyInfo.name}</h3>
                    <p className="text-xs text-gray-500">{companyInfo.industry}</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm mb-4">
                  <div className="flex justify-between"><span className="text-gray-500">Size</span><span className="font-medium">{companyInfo.size}</span></div>
                  <div className="flex justify-between"><span className="text-gray-500">Founded</span><span className="font-medium">{companyInfo.founded}</span></div>
                  <div className="flex justify-between"><span className="text-gray-500">HQ</span><span className="font-medium">{companyInfo.headquarters}</span></div>
                </div>
                <a href={`https://${companyInfo.website}`} target="_blank" rel="noopener noreferrer" className="block text-center py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-[#5B4FD6] hover:bg-[#5B4FD6]/5 transition-colors">
                  View Company Profile →
                </a>
              </div>

              {/* Related Jobs */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6">
                <h3 className="font-bold text-[#1a1a2e] mb-4">Similar Jobs</h3>
                <div className="space-y-3">
                  {relatedJobs.map((job, i) => (
                    <Link key={i} href="/jobs/job-detail" className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors group">
                      <div className={`w-10 h-10 ${job.color} rounded-lg flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>{job.logo}</div>
                      <div className="min-w-0 flex-1">
                        <div className="font-medium text-[#1a1a2e] text-sm group-hover:text-[#5B4FD6] transition-colors truncate">{job.title}</div>
                        <div className="text-xs text-gray-500">{job.company} · {job.location}</div>
                      </div>
                      <span className="text-xs text-[#5B4FD6] font-medium whitespace-nowrap">{job.salary.split(' - ')[0]}</span>
                    </Link>
                  ))}
                </div>
                <Link href="/jobs" className="block text-center mt-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-[#5B4FD6] hover:bg-[#5B4FD6]/5 transition-colors">
                  View All Jobs →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </InnerLayout>
  );
}
