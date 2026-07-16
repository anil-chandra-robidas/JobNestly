'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const jobTypes = ['Full-time', 'Part-time', 'Contract', 'Remote', 'Internship'];
const experienceLevels = ['Entry Level', 'Mid Level', 'Senior', 'Lead', 'Executive'];
const categories = ['Development', 'Design', 'Marketing', 'Finance', 'HR', 'Data Science', 'Customer Support', 'Sales'];

const benefits = [
  { icon: '🚀', title: 'Reach 50K+ Candidates', desc: 'Your listing is seen by thousands of qualified professionals.' },
  { icon: '⚡', title: 'AI-Powered Matching', desc: 'Our algorithm sends your job to the most relevant candidates.' },
  { icon: '📊', title: 'Real-Time Analytics', desc: 'Track views, applications, and engagement in your dashboard.' },
  { icon: '🎯', title: 'Verified Employers', desc: 'Build trust with a verified badge on your company profile.' },
];

export default function PostJob() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '', company: '', location: '', type: 'Full-time', category: 'Development',
    salaryMin: '', salaryMax: '', experience: 'Mid Level', remote: 'On-site',
    description: '', requirements: '', benefits: '', company_logo: '',
    companyWebsite: '', companySize: '1-50', deadline: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await fetch('/api/jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: formData.title, company: formData.company, location: formData.location,
          type: formData.type, salary: `$${formData.salaryMin}K - $${formData.salaryMax}K`,
          description: formData.description, requirements: formData.requirements,
          company_logo: formData.company_logo,
        }),
      });
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to create job');
      }
      router.push('/jobs');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-9 h-9 bg-[#5B4FD6] rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </div>
              <span className="text-xl font-bold text-[#1a1a2e]">Job<span className="text-[#5B4FD6]">Nestly</span></span>
            </Link>
            <Link href="/jobs" className="text-sm text-gray-500 hover:text-[#5B4FD6] flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
              Back to Jobs
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            {/* Progress Steps */}
            <div className="bg-white rounded-2xl border border-gray-100 p-4 mb-6">
              <div className="flex items-center justify-between">
                {[1, 2, 3].map(s => (
                  <div key={s} className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${step >= s ? 'bg-[#5B4FD6] text-white' : 'bg-gray-100 text-gray-400'}`}>{s}</div>
                    <span className={`text-sm font-medium hidden sm:block ${step >= s ? 'text-[#5B4FD6]' : 'text-gray-400'}`}>{s === 1 ? 'Job Details' : s === 2 ? 'Company Info' : 'Description'}</span>
                  </div>
                ))}
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl text-sm mb-6">{error}</div>
            )}

            <form onSubmit={handleSubmit}>
              {/* Step 1: Job Details */}
              {step === 1 && (
                <div className="bg-white rounded-2xl border border-gray-100 p-8">
                  <h2 className="text-xl font-bold text-[#1a1a2e] mb-1">Job Details</h2>
                  <p className="text-gray-500 text-sm mb-6">Tell candidates about the position</p>

                  <div className="space-y-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Job Title *</label>
                      <input type="text" name="title" value={formData.title} onChange={handleChange} required placeholder="e.g. Senior Software Engineer" className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5B4FD6] focus:border-transparent" />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Category *</label>
                        <select name="category" value={formData.category} onChange={handleChange} className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5B4FD6] appearance-none bg-white">
                          {categories.map(c => <option key={c}>{c}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Job Type *</label>
                        <select name="type" value={formData.type} onChange={handleChange} className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5B4FD6] appearance-none bg-white">
                          {jobTypes.map(t => <option key={t}>{t}</option>)}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Location *</label>
                      <input type="text" name="location" value={formData.location} onChange={handleChange} required placeholder="e.g. San Francisco, CA" className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5B4FD6] focus:border-transparent" />
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Min Salary ($K) *</label>
                        <input type="number" name="salaryMin" value={formData.salaryMin} onChange={handleChange} required placeholder="50" className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5B4FD6] focus:border-transparent" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Max Salary ($K) *</label>
                        <input type="number" name="salaryMax" value={formData.salaryMax} onChange={handleChange} required placeholder="80" className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5B4FD6] focus:border-transparent" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Experience *</label>
                        <select name="experience" value={formData.experience} onChange={handleChange} className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5B4FD6] appearance-none bg-white">
                          {experienceLevels.map(l => <option key={l}>{l}</option>)}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Work Setup *</label>
                      <div className="flex gap-3">
                        {['On-site', 'Remote', 'Hybrid'].map(opt => (
                          <button key={opt} type="button" onClick={() => setFormData({...formData, remote: opt})} className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${formData.remote === opt ? 'bg-[#5B4FD6] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>{opt}</button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end mt-8">
                    <button type="button" onClick={() => setStep(2)} className="bg-[#5B4FD6] text-white px-8 py-3 rounded-xl font-semibold hover:bg-[#4A3FC5] transition-colors">
                      Next: Company Info →
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Company Info */}
              {step === 2 && (
                <div className="bg-white rounded-2xl border border-gray-100 p-8">
                  <h2 className="text-xl font-bold text-[#1a1a2e] mb-1">Company Information</h2>
                  <p className="text-gray-500 text-sm mb-6">Tell candidates about your company</p>

                  <div className="space-y-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Company Name *</label>
                      <input type="text" name="company" value={formData.company} onChange={handleChange} required placeholder="e.g. TechCorp Inc." className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5B4FD6] focus:border-transparent" />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Company Website</label>
                        <input type="url" name="companyWebsite" value={formData.companyWebsite} onChange={handleChange} placeholder="https://example.com" className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5B4FD6] focus:border-transparent" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Company Size</label>
                        <select name="companySize" value={formData.companySize} onChange={handleChange} className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5B4FD6] appearance-none bg-white">
                          <option value="1-50">1 - 50 employees</option>
                          <option value="51-200">51 - 200 employees</option>
                          <option value="201-1000">201 - 1,000 employees</option>
                          <option value="1000+">1,000+ employees</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Company Logo URL</label>
                      <input type="url" name="company_logo" value={formData.company_logo} onChange={handleChange} placeholder="https://example.com/logo.png" className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5B4FD6] focus:border-transparent" />
                      <p className="text-xs text-gray-400 mt-1">Leave empty to use auto-generated placeholder</p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Application Deadline</label>
                      <input type="date" name="deadline" value={formData.deadline} onChange={handleChange} className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5B4FD6] focus:border-transparent" />
                    </div>
                  </div>

                  <div className="flex justify-between mt-8">
                    <button type="button" onClick={() => setStep(1)} className="px-6 py-3 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">← Back</button>
                    <button type="button" onClick={() => setStep(3)} className="bg-[#5B4FD6] text-white px-8 py-3 rounded-xl font-semibold hover:bg-[#4A3FC5] transition-colors">Next: Description →</button>
                  </div>
                </div>
              )}

              {/* Step 3: Description */}
              {step === 3 && (
                <div className="bg-white rounded-2xl border border-gray-100 p-8">
                  <h2 className="text-xl font-bold text-[#1a1a2e] mb-1">Job Description</h2>
                  <p className="text-gray-500 text-sm mb-6">Provide detailed information about the role</p>

                  <div className="space-y-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Job Description *</label>
                      <textarea name="description" value={formData.description} onChange={handleChange} required rows={6} placeholder="Describe the role, responsibilities, and what a typical day looks like..." className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5B4FD6] focus:border-transparent resize-none" />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Requirements *</label>
                      <textarea name="requirements" value={formData.requirements} onChange={handleChange} required rows={5} placeholder="List the required skills, qualifications, and experience..." className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5B4FD6] focus:border-transparent resize-none" />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Benefits & Perks</label>
                      <textarea name="benefits" value={formData.benefits} onChange={handleChange} rows={4} placeholder="Health insurance, 401k, remote work, flexible hours..." className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5B4FD6] focus:border-transparent resize-none" />
                    </div>
                  </div>

                  <div className="flex justify-between mt-8">
                    <button type="button" onClick={() => setStep(2)} className="px-6 py-3 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">← Back</button>
                    <button type="submit" disabled={loading} className="bg-[#10B981] text-white px-8 py-3 rounded-xl font-semibold hover:bg-[#059669] transition-colors disabled:opacity-50 flex items-center gap-2">
                      {loading ? 'Posting...' : 'Publish Job Listing'}
                      {!loading && <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Live Preview */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 sticky top-24">
              <h3 className="font-bold text-[#1a1a2e] mb-4 text-sm uppercase tracking-wider">Live Preview</h3>
              <div className="border border-gray-100 rounded-xl p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-[#5B4FD6] rounded-lg flex items-center justify-center text-white font-bold text-sm">
                    {formData.company ? formData.company[0] : 'C'}
                  </div>
                  <div>
                    <h4 className="font-bold text-[#1a1a2e] text-sm">{formData.title || 'Job Title'}</h4>
                    <p className="text-xs text-gray-500">{formData.company || 'Company Name'}</p>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mb-3">📍 {formData.location || 'Location'} · {formData.type}</p>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  <span className="text-xs bg-[#5B4FD6]/10 text-[#5B4FD6] px-2 py-0.5 rounded-full">{formData.category}</span>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{formData.experience}</span>
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">{formData.remote}</span>
                </div>
                {(formData.salaryMin || formData.salaryMax) && (
                  <div className="text-[#5B4FD6] font-bold text-sm">${formData.salaryMin || '0'}K - ${formData.salaryMax || '0'}K /year</div>
                )}
              </div>
            </div>

            {/* Benefits */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h3 className="font-bold text-[#1a1a2e] mb-4">Why Post Here?</h3>
              <div className="space-y-4">
                {benefits.map((b, i) => (
                  <div key={i} className="flex gap-3">
                    <span className="text-xl">{b.icon}</span>
                    <div>
                      <h4 className="font-semibold text-[#1a1a2e] text-sm">{b.title}</h4>
                      <p className="text-xs text-gray-500">{b.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tips */}
            <div className="bg-[#5B4FD6]/5 rounded-2xl border border-[#5B4FD6]/10 p-6">
              <h3 className="font-bold text-[#5B4FD6] mb-3 flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                Posting Tips
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2"><span className="text-[#5B4FD6] mt-0.5">•</span> Use a clear, specific job title</li>
                <li className="flex items-start gap-2"><span className="text-[#5B4FD6] mt-0.5">•</span> Include salary range for 3x more applications</li>
                <li className="flex items-start gap-2"><span className="text-[#5B4FD6] mt-0.5">•</span> Describe responsibilities clearly</li>
                <li className="flex items-start gap-2"><span className="text-[#5B4FD6] mt-0.5">•</span> List only must-have requirements</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
