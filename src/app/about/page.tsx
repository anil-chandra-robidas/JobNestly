'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import InnerLayout from '@/components/InnerLayout';
import Image from 'next/image';
import Link from 'next/link';

const team = [
  { name: 'Sarah Johnson', role: 'CEO & Founder', desc: 'Former VP at Google. 15+ years in talent acquisition.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face', social: { linkedin: '#', twitter: '#' } },
  { name: 'Michael Chen', role: 'Head of Operations', desc: 'Ex-McKinsey. Expert in scaling recruitment operations.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face', social: { linkedin: '#', twitter: '#' } },
  { name: 'Emily Davis', role: 'Lead Recruiter', desc: 'Specialized in tech hiring. 500+ successful placements.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face', social: { linkedin: '#', twitter: '#' } },
  { name: 'James Wilson', role: 'Tech Lead', desc: 'Full-stack engineer building our AI matching platform.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face', social: { linkedin: '#', twitter: '#' } },
  { name: 'Lisa Anderson', role: 'Head of Marketing', desc: 'Grew employer brand presence by 300% in 2 years.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face', social: { linkedin: '#', twitter: '#' } },
  { name: 'David Kim', role: 'Data Scientist', desc: 'Builds AI models that match candidates to roles.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face', social: { linkedin: '#', twitter: '#' } },
];

const values = [
  { icon: '🎯', title: 'Mission-Driven', desc: 'We believe everyone deserves access to meaningful career opportunities.' },
  { icon: '🤝', title: 'Trust First', desc: 'Every listing is verified, every interaction is transparent.' },
  { icon: '🚀', title: 'Innovation', desc: 'We leverage AI and technology to streamline the hiring process.' },
  { icon: '❤️', title: 'People-Centric', desc: 'Our success is measured by the careers we help build.' },
  { icon: '📈', title: 'Results Focused', desc: 'We measure everything and optimize for outcomes that matter.' },
  { icon: '🌍', title: 'Inclusive', desc: 'We champion diversity and equal opportunity in every hire.' },
];

const milestones = [
  { year: '2015', title: 'Founded', desc: 'Started as a boutique recruiting firm in San Francisco with 3 team members.' },
  { year: '2017', title: 'First 1,000 Placements', desc: 'Reached our first milestone of 1,000 successful job placements.' },
  { year: '2019', title: 'AI Platform Launch', desc: 'Launched our AI-powered matching technology for faster, better hires.' },
  { year: '2021', title: 'Series A Funding', desc: 'Raised $12M to expand operations across the United States.' },
  { year: '2023', title: '50K+ Placements', desc: 'Surpassed 50,000 successful placements with 98% client satisfaction.' },
  { year: '2025', title: 'Global Expansion', desc: 'Expanded to 50+ countries with 500+ partner companies worldwide.' },
];

const stats = [
  { value: '10+', label: 'Years of Experience' },
  { value: '50K+', label: 'Placements Made' },
  { value: '500+', label: 'Partner Companies' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '21', label: 'Avg. Days to Fill' },
  { value: '50+', label: 'Countries Served' },
];

const testimonials = [
  { name: 'Robert Fox', role: 'CTO, TechStart', text: 'JobNestly found us a CTO-level hire in just 18 days. Their understanding of the tech industry is unmatched.', avatar: 'RF' },
  { name: 'Jennifer Lee', role: 'HR Director, GlobalCorp', text: 'We have partnered with them for 3 years. They consistently deliver quality candidates ahead of schedule.', avatar: 'JL' },
  { name: 'Mark Thompson', role: 'Founder, GrowthLabs', text: 'As a startup founder, I needed someone who understood our culture. They nailed it on the first try.', avatar: 'MT' },
];

const clients = ['Google', 'Microsoft', 'Amazon', 'Meta', 'Apple', 'Netflix', 'Spotify', 'Adobe'];

export default function AboutPage() {
  return <Suspense fallback={null}><AboutPageInner /></Suspense>;
}

function AboutPageInner() {
  const searchParams = useSearchParams();
  const theme = (searchParams.get('theme') as 'v1' | 'v2' | 'v3') || 'v1';
  return (
    <InnerLayout title="About Us" subtitle="Learn about our mission to transform how America hires" theme={theme}>
      {/* Our Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="bg-[#5B4FD6]/10 text-[#5B4FD6] text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">Our Story</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mt-4 mb-6">
                Transforming Hiring Since <span className="text-[#5B4FD6]">2015</span>
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                JobNestly was founded with a simple vision: make hiring transparent, efficient, and accessible for everyone. What started as a small recruiting firm has grown into a comprehensive hiring platform serving thousands of employers and job seekers across the United States.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Our team of experienced recruiters and technologists work together to create meaningful connections between talent and opportunity. We believe that the right job can transform a life, and the right hire can transform a business.
              </p>
              <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#5B4FD6]/10 rounded-xl flex items-center justify-center text-[#5B4FD6] text-xl">🏢</div>
                  <div>
                    <div className="text-xl font-bold text-[#1a1a2e]">10+</div>
                    <div className="text-sm text-gray-500">Years Experience</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#10B981]/10 rounded-xl flex items-center justify-center text-[#10B981] text-xl">👥</div>
                  <div>
                    <div className="text-xl font-bold text-[#1a1a2e]">50K+</div>
                    <div className="text-sm text-gray-500">Placements Made</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#EAB308]/10 rounded-xl flex items-center justify-center text-[#EAB308] text-xl">⭐</div>
                  <div>
                    <div className="text-xl font-bold text-[#1a1a2e]">98%</div>
                    <div className="text-sm text-gray-500">Satisfaction Rate</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden">
                <Image src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop" alt="Our Team" width={600} height={400} className="w-full h-[400px] object-cover" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-[#5B4FD6] text-white p-6 rounded-2xl shadow-xl">
                <div className="text-4xl font-bold">25+</div>
                <div className="text-sm text-white/80">Years of Excellence</div>
              </div>
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl p-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#10B981] rounded-full flex items-center justify-center text-white">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <div>
                    <div className="font-bold text-[#1a1a2e]">Award Winning</div>
                    <div className="text-xs text-gray-500">Best Hiring Platform 2025</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-[#0f172a]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white/5 rounded-2xl p-8 border border-white/10">
              <div className="w-14 h-14 bg-[#5B4FD6]/20 rounded-xl flex items-center justify-center text-2xl mb-5">🎯</div>
              <h3 className="text-2xl font-bold text-white mb-4">Our Mission</h3>
              <p className="text-gray-400 leading-relaxed">
                To connect exceptional talent with extraordinary opportunities, making the hiring process transparent, efficient, and accessible for employers and job seekers alike.
              </p>
            </div>
            <div className="bg-white/5 rounded-2xl p-8 border border-white/10">
              <div className="w-14 h-14 bg-[#EAB308]/20 rounded-xl flex items-center justify-center text-2xl mb-5">🔭</div>
              <h3 className="text-2xl font-bold text-white mb-4">Our Vision</h3>
              <p className="text-gray-400 leading-relaxed">
                To become the most trusted hiring platform in the United States, where every company finds the right talent and every individual discovers their dream career.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <span className="bg-[#5B4FD6]/10 text-[#5B4FD6] text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">Our Values</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mt-4">What We <span className="text-[#5B4FD6]">Stand For</span></h2>
            <p className="text-gray-500 mt-2">The principles that guide everything we do</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <div key={i} className="bg-white rounded-2xl p-7 hover:shadow-lg hover:border-[#5B4FD6]/20 border border-gray-100 transition-all group">
                <div className="w-14 h-14 bg-[#5B4FD6]/10 rounded-xl flex items-center justify-center text-3xl mb-4 group-hover:bg-[#5B4FD6] group-hover:text-white transition-colors">{v.icon}</div>
                <h3 className="text-lg font-bold text-[#1a1a2e] mb-2">{v.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-14">
            <span className="bg-[#5B4FD6]/10 text-[#5B4FD6] text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">Our Journey</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mt-4">Key Milestones</h2>
          </div>
          <div className="relative">
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-[#5B4FD6]/20 -translate-x-1/2"></div>
            <div className="space-y-12">
              {milestones.map((m, i) => (
                <div key={i} className={`relative flex flex-col md:flex-row items-center gap-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className={`flex-1 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="bg-gray-50 rounded-2xl p-6 hover:shadow-md transition-shadow">
                      <span className="text-[#5B4FD6] text-sm font-bold">{m.year}</span>
                      <h3 className="text-lg font-bold text-[#1a1a2e] mt-1 mb-2">{m.title}</h3>
                      <p className="text-sm text-gray-600">{m.desc}</p>
                    </div>
                  </div>
                  <div className="w-10 h-10 bg-[#5B4FD6] rounded-full flex items-center justify-center text-white text-sm font-bold z-10 shadow-lg shadow-[#5B4FD6]/30">{i + 1}</div>
                  <div className="flex-1 hidden md:block"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-[#5B4FD6]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-white/70 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <span className="bg-[#5B4FD6]/10 text-[#5B4FD6] text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">Our Team</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mt-4">Meet the <span className="text-[#5B4FD6]">Experts</span></h2>
            <p className="text-gray-500 mt-2">The people behind our success</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((member, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all group">
                <div className="h-48 bg-gradient-to-br from-[#5B4FD6]/10 to-[#5B4FD6]/5 flex items-center justify-center relative overflow-hidden">
                  <Image src={member.avatar} alt={member.name} width={120} height={120} className="rounded-full object-cover w-24 h-24 group-hover:scale-110 transition-transform" />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-lg font-bold text-[#1a1a2e]">{member.name}</h3>
                  <p className="text-[#5B4FD6] text-sm font-medium mb-3">{member.role}</p>
                  <p className="text-gray-500 text-sm mb-4">{member.desc}</p>
                  <div className="flex justify-center gap-3">
                    <a href={member.social.linkedin} className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 hover:bg-[#5B4FD6] hover:text-white transition-colors">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 6a2 2 0 100-4 2 2 0 000 4z" /></svg>
                    </a>
                    <a href={member.social.twitter} className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 hover:bg-[#5B4FD6] hover:text-white transition-colors">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" /></svg>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <span className="bg-[#5B4FD6]/10 text-[#5B4FD6] text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">Testimonials</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mt-4">What Clients Say About Us</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-gray-50 rounded-2xl p-8 relative">
                <div className="text-5xl text-[#5B4FD6]/10 absolute top-4 right-6">&ldquo;</div>
                <p className="text-gray-600 italic mb-6 relative z-10 leading-relaxed">{t.text}</p>
                <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                  <div className="w-11 h-11 bg-[#5B4FD6] rounded-full flex items-center justify-center text-white font-bold text-sm">{t.avatar}</div>
                  <div>
                    <p className="font-bold text-[#1a1a2e] text-sm">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-center text-sm text-gray-500 mb-8 uppercase tracking-wider font-medium">Trusted by leading companies</p>
          <div className="flex items-center justify-center gap-12 flex-wrap opacity-40">
            {clients.map(brand => (
              <span key={brand} className="text-2xl font-bold text-[#1a1a2e]">{brand}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#5B4FD6]">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Find Your Dream Job?</h2>
          <p className="text-white/80 mb-8 max-w-lg mx-auto">Join thousands of professionals who have found their perfect role through JobNestly.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/jobs" className="bg-white text-[#5B4FD6] px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Browse Jobs
            </Link>
            <Link href="/contact" className="border-2 border-white/30 text-white px-8 py-3 rounded-lg font-semibold hover:border-white/60 transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </InnerLayout>
  );
}
