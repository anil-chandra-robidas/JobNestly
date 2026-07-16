'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import InnerLayout from '@/components/InnerLayout';
import Link from 'next/link';

const serviceCategories = [
  { name: 'All Services', icon: '📋' },
  { name: 'Recruitment', icon: '🔍' },
  { name: 'Staffing', icon: '👥' },
  { name: 'Consulting', icon: '💼' },
  { name: 'Training', icon: '🎓' },
];

const services = [
  { slug: 'executive-search', icon: '🔍', title: 'Executive Search', desc: 'We identify and recruit top-tier executive talent for leadership positions across industries.', features: ['C-Suite Recruitment', 'Board Member Search', 'Succession Planning'], category: 'Recruitment', price: 'From $5,000', rating: 4.9, projects: 120 },
  { slug: 'permanent-placement', icon: '👥', title: 'Permanent Placement', desc: 'Our comprehensive recruitment process ensures we find the perfect match for permanent positions.', features: ['Full Cycle Recruiting', 'Skills Assessment', 'Background Verification'], category: 'Recruitment', price: 'From $2,500', rating: 4.8, projects: 340 },
  { slug: 'contract-staffing', icon: '📋', title: 'Contract Staffing', desc: 'Flexible staffing solutions for temporary and project-based workforce needs.', features: ['Temp-to-Hire', 'Project Staffing', 'Payroll Management'], category: 'Staffing', price: 'From $1,800', rating: 4.7, projects: 210 },
  { slug: 'rpo-services', icon: '🏢', title: 'RPO Services', desc: 'Outsource your entire recruitment function to our expert team for improved efficiency.', features: ['End-to-End RPO', 'Recruitment Analytics', 'Employer Branding'], category: 'Consulting', price: 'Custom Pricing', rating: 4.9, projects: 85 },
  { slug: 'career-coaching', icon: '💼', title: 'Career Coaching', desc: 'Professional guidance to help you navigate your career path and achieve your goals.', features: ['Resume Review', 'Interview Prep', 'Salary Negotiation'], category: 'Consulting', price: 'From $200', rating: 4.8, projects: 560 },
  { slug: 'training-programs', icon: '🎓', title: 'Training Programs', desc: 'Skill development programs to prepare candidates for in-demand roles.', features: ['Technical Training', 'Soft Skills Workshop', 'Certification Prep'], category: 'Training', price: 'From $500', rating: 4.6, projects: 180 },
  { slug: 'talent-analytics', icon: '📊', title: 'Talent Analytics', desc: 'Data-driven insights to optimize your hiring strategy and workforce planning.', features: ['Market Intelligence', 'Compensation Benchmarking', 'Workforce Planning'], category: 'Consulting', price: 'From $1,200', rating: 4.7, projects: 95 },
  { slug: 'employer-branding', icon: '🎨', title: 'Employer Branding', desc: 'Build a compelling employer brand that attracts top talent to your organization.', features: ['Brand Strategy', 'Career Page Design', 'Social Media Presence'], category: 'Consulting', price: 'From $3,000', rating: 4.8, projects: 65 },
];

const howItWorks = [
  { num: '01', title: 'Tell Us Your Needs', desc: 'Share your hiring requirements, company culture, and ideal candidate profile with our team.', icon: '📝' },
  { num: '02', title: 'We Source Talent', desc: 'Our AI-powered matching and expert recruiters find the best candidates for your roles.', icon: '🔍' },
  { num: '03', title: 'Review & Interview', desc: 'Screen curated candidates and conduct interviews with our structured assessment process.', icon: '👥' },
  { num: '04', title: 'Hire & Onboard', desc: 'Make your hire and we support the onboarding process for a smooth transition.', icon: '🎉' },
];

const whyChooseUs = [
  { title: 'Industry Expertise', desc: 'Deep knowledge across tech, healthcare, finance, and more.', icon: '🏢', stat: '15+' },
  { title: 'Fast Turnaround', desc: 'Average time-to-fill of 21 days vs. industry average of 42.', icon: '⚡', stat: '21 days' },
  { title: 'Quality Guarantee', desc: '90-day replacement guarantee on all permanent placements.', icon: '✅', stat: '90 days' },
  { title: 'Global Reach', desc: 'Access to talent pools across 50+ countries worldwide.', icon: '🌍', stat: '50+' },
];

const testimonials = [
  { name: 'Sarah Johnson', role: 'VP of Engineering, TechCorp', text: 'They found us a senior architect in just 12 days. The quality of candidates was outstanding — far better than any other agency we have used.', avatar: 'SJ' },
  { name: 'Michael Chen', role: 'HR Director, FinanceHub', text: 'Their RPO service transformed our hiring process. We reduced cost-per-hire by 40% while improving candidate quality significantly.', avatar: 'MC' },
  { name: 'Emily Rodriguez', role: 'CEO, StartupXYZ', text: 'As a startup, we needed someone who understood our culture. They delivered three perfect candidates within the first week.', avatar: 'ER' },
];

const stats = [
  { value: '2,500+', label: 'Successful Placements' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '21', label: 'Avg. Days to Fill' },
  { value: '500+', label: 'Partner Companies' },
];

const faqs = [
  { q: 'How long does the typical recruitment process take?', a: 'Our average time-to-fill is 21 days for standard roles and 30-45 days for executive positions. We use AI-powered matching to speed up the sourcing phase.' },
  { q: 'What industries do you specialize in?', a: 'We cover Technology, Healthcare, Finance, Manufacturing, Retail, and Energy sectors. Our recruiters have deep domain expertise in each vertical.' },
  { q: 'Do you offer a guarantee on placements?', a: 'Yes, we provide a 90-day replacement guarantee. If a placed candidate leaves or is terminated within 90 days, we will fill the position at no additional cost.' },
  { q: 'What is the difference between RPO and traditional recruiting?', a: 'RPO (Recruitment Process Outsourcing) is a long-term partnership where we become an extension of your HR team, managing your entire recruitment function. Traditional recruiting is project-based for specific roles.' },
  { q: 'How do you source candidates?', a: 'We use a multi-channel approach: our proprietary database of 500K+ candidates, AI-powered job matching, professional network outreach, and targeted headhunting for niche roles.' },
];

export default function ServicesPage() {
  return <Suspense fallback={null}><ServicesPageInner /></Suspense>;
}

function ServicesPageInner() {
  const searchParams = useSearchParams();
  const theme = (searchParams.get('theme') as 'v1' | 'v2' | 'v3') || 'v1';
  const [activeCategory, setActiveCategory] = useState('All Services');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const filteredServices = activeCategory === 'All Services'
    ? services
    : services.filter(s => s.category === activeCategory);

  return (
    <InnerLayout title="Our Services" subtitle="Comprehensive hiring solutions for employers and career guidance for job seekers" theme={theme}>
      {/* Services Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          {/* Category Tabs */}
          <div className="flex gap-3 mb-10 overflow-x-auto pb-2">
            {serviceCategories.map(cat => (
              <button
                key={cat.name}
                onClick={() => setActiveCategory(cat.name)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${activeCategory === cat.name ? 'bg-[#5B4FD6] text-white shadow-lg shadow-[#5B4FD6]/25' : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'}`}
              >
                <span>{cat.icon}</span>
                {cat.name}
              </button>
            ))}
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredServices.map((service, i) => (
              <div key={i} className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:border-[#5B4FD6]/20 transition-all">
                <div className="h-40 bg-gradient-to-br from-[#5B4FD6]/5 to-[#5B4FD6]/10 flex items-center justify-center relative">
                  <span className="text-5xl group-hover:scale-110 transition-transform">{service.icon}</span>
                  <div className="absolute top-3 right-3 bg-white rounded-full px-2.5 py-1 text-xs font-bold text-[#5B4FD6] shadow-sm">
                    ★ {service.rating}
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs bg-[#5B4FD6]/10 text-[#5B4FD6] px-2 py-0.5 rounded-full font-medium">{service.category}</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#1a1a2e] mb-2 group-hover:text-[#5B4FD6] transition-colors">{service.title}</h3>
                  <p className="text-gray-500 text-sm mb-4 line-clamp-2">{service.desc}</p>
                  <ul className="space-y-1.5 mb-4">
                    {service.features.map((f, j) => (
                      <li key={j} className="flex items-center gap-2 text-xs text-gray-600">
                        <svg className="w-3.5 h-3.5 text-[#10B981] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div>
                      <span className="text-[#5B4FD6] font-bold text-sm">{service.price}</span>
                      <span className="text-gray-400 text-xs ml-1">· {service.projects} projects</span>
                    </div>
                    <Link href={`/services/${service.slug}`} className="text-[#5B4FD6] text-sm font-medium hover:underline">View →</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <span className="bg-[#5B4FD6]/10 text-[#5B4FD6] text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">Process</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mt-4">How It Works</h2>
            <p className="text-gray-500 mt-2 max-w-lg mx-auto">Our streamlined process makes hiring simple and effective</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            <div className="hidden lg:block absolute top-12 left-[12%] right-[12%] h-0.5 bg-[#5B4FD6]/10"></div>
            {howItWorks.map((step, i) => (
              <div key={i} className="text-center relative">
                <div className="w-20 h-20 bg-white rounded-2xl shadow-md flex items-center justify-center text-4xl mx-auto mb-5 relative z-10 border border-gray-100 group-hover:border-[#5B4FD6]/30">
                  {step.icon}
                </div>
                <div className="text-[#5B4FD6] text-xs font-bold mb-2 uppercase tracking-wider">Step {step.num}</div>
                <h3 className="text-lg font-bold text-[#1a1a2e] mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="bg-[#5B4FD6]/10 text-[#5B4FD6] text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">Why Us</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mt-4 mb-6">
                Why Top Companies <span className="text-[#5B4FD6]">Choose Us</span>
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                We combine cutting-edge technology with deep industry expertise to deliver exceptional hiring outcomes. Our data-driven approach ensures every placement is the right fit.
              </p>
              <div className="grid grid-cols-2 gap-6">
                {whyChooseUs.map((item, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="w-10 h-10 bg-[#5B4FD6]/10 rounded-lg flex items-center justify-center text-[#5B4FD6] flex-shrink-0 text-lg">{item.icon}</div>
                    <div>
                      <h4 className="font-bold text-[#1a1a2e] text-sm mb-1">{item.title}</h4>
                      <p className="text-gray-500 text-xs">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <div key={i} className="bg-gray-50 rounded-2xl p-6 text-center hover:bg-[#5B4FD6]/5 transition-colors">
                  <div className="text-3xl font-bold text-[#5B4FD6]">{stat.value}</div>
                  <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <span className="bg-[#5B4FD6]/10 text-[#5B4FD6] text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">Testimonials</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mt-4">What Our Clients Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow relative">
                <div className="text-5xl text-[#5B4FD6]/10 absolute top-4 right-6">&ldquo;</div>
                <p className="text-gray-600 italic mb-6 relative z-10 leading-relaxed">{t.text}</p>
                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                  <div className="w-11 h-11 bg-[#5B4FD6] rounded-full flex items-center justify-center text-white font-bold text-sm">{t.avatar}</div>
                  <div>
                    <p className="font-bold text-[#1a1a2e] text-sm">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.role}</p>
                  </div>
                  <div className="ml-auto text-[#EAB308] text-sm">★★★★★</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-14">
            <span className="bg-[#5B4FD6]/10 text-[#5B4FD6] text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">FAQ</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mt-4">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-gray-50 rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="font-semibold text-[#1a1a2e] text-sm pr-4">{faq.q}</span>
                  <svg className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 text-sm text-gray-600 leading-relaxed">{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#5B4FD6]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Transform Your Hiring?</h2>
              <p className="text-white/80 mb-8 leading-relaxed">
                Join 500+ companies that trust us to find exceptional talent. Get started with a free consultation today.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/contact" className="bg-white text-[#5B4FD6] px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                  Get Free Consultation
                </Link>
                <Link href="/post-job" className="border-2 border-white/30 text-white px-8 py-3 rounded-lg font-semibold hover:border-white/60 transition-colors">
                  Post a Job
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <div key={i} className="bg-white/10 rounded-2xl p-5 text-center backdrop-blur-sm">
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-xs text-white/60 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </InnerLayout>
  );
}
