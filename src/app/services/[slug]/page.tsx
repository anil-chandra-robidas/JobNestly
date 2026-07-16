import InnerLayout from '@/components/InnerLayout';
import Link from 'next/link';
import { notFound } from 'next/navigation';

const services = [
  {
    slug: 'executive-search',
    icon: '🔍',
    title: 'Executive Search',
    shortDesc: 'We identify and recruit top-tier executive talent for leadership positions across industries.',
    heroDesc: 'Partner with us to find visionary leaders who will drive your organization forward. Our executive search practice combines deep industry expertise with a rigorous assessment methodology.',
    features: [
      { title: 'C-Suite Recruitment', desc: 'Comprehensive search for CEOs, CFOs, CTOs, and other C-level positions with confidentiality and precision.' },
      { title: 'Board Member Search', desc: 'Identify qualified board candidates with the right mix of skills, experience, and cultural fit.' },
      { title: 'Succession Planning', desc: 'Strategic planning to ensure leadership continuity and organizational resilience.' },
    ],
    process: [
      { step: '01', title: 'Needs Assessment', desc: 'Deep dive into your organization culture, goals, and leadership requirements.' },
      { step: '02', title: 'Talent Mapping', desc: 'Comprehensive market research to identify potential candidates across industries.' },
      { step: '03', title: 'Candidate Evaluation', desc: 'Rigorous screening including leadership assessments and reference checks.' },
      { step: '04', title: 'Placement & Support', desc: 'Seamless onboarding support and post-placement follow-up.' },
    ],
    stats: [
      { value: '500+', label: 'Executives Placed' },
      { value: '98%', label: 'Retention Rate' },
      { value: '45', label: 'Days Average Fill' },
      { value: '15+', label: 'Years Experience' },
    ],
  },
  {
    slug: 'permanent-placement',
    icon: '👥',
    title: 'Permanent Placement',
    shortDesc: 'Our comprehensive recruitment process ensures we find the perfect match for permanent positions.',
    heroDesc: 'Build your dream team with our permanent placement services. We go beyond resumes to find candidates who align with your company values and long-term objectives.',
    features: [
      { title: 'Full Cycle Recruiting', desc: 'End-to-end recruitment management from job posting to offer acceptance.' },
      { title: 'Skills Assessment', desc: 'Technical and behavioral evaluations to ensure candidate competency.' },
      { title: 'Background Verification', desc: 'Thorough vetting including employment history, education, and references.' },
    ],
    process: [
      { step: '01', title: 'Job Analysis', desc: 'Understand role requirements, team dynamics, and success metrics.' },
      { step: '02', title: 'Sourcing Strategy', desc: 'Multi-channel approach including direct search, referrals, and job boards.' },
      { step: '03', title: 'Screening & Interviews', desc: 'Structured interviews with skills testing and cultural fit assessment.' },
      { step: '04', title: 'Offer Management', desc: 'Salary negotiation and seamless offer coordination.' },
    ],
    stats: [
      { value: '2,500+', label: 'Placements Made' },
      { value: '95%', label: 'Satisfaction Rate' },
      { value: '32', label: 'Days Average Fill' },
      { value: '50+', label: 'Industries Served' },
    ],
  },
  {
    slug: 'contract-staffing',
    icon: '📋',
    title: 'Contract Staffing',
    shortDesc: 'Flexible staffing solutions for temporary and project-based workforce needs.',
    heroDesc: 'Scale your workforce up or down with our flexible contract staffing solutions. Get access to pre-vetted professionals ready to hit the ground running.',
    features: [
      { title: 'Temp-to-Hire', desc: 'Try before you buy with temporary assignments leading to permanent positions.' },
      { title: 'Project Staffing', desc: 'Specialized talent for time-sensitive projects and seasonal demands.' },
      { title: 'Payroll Management', desc: 'Complete payroll administration, benefits, and compliance handling.' },
    ],
    process: [
      { step: '01', title: 'Requirements Gathering', desc: 'Quick turnaround on understanding your immediate staffing needs.' },
      { step: '02', title: 'Candidate Matching', desc: 'Access our database of pre-screened, available contractors.' },
      { step: '03', title: 'Onboarding', desc: 'Fast-track onboarding with all administrative details handled.' },
      { step: '04', title: 'Ongoing Support', desc: 'Continuous management and replacement guarantees.' },
    ],
    stats: [
      { value: '1,200+', label: 'Contractors Active' },
      { value: '24hr', label: 'Average Deployment' },
      { value: '85%', label: 'Conversion Rate' },
      { value: '100%', label: 'Compliance Rate' },
    ],
  },
  {
    slug: 'rpo-services',
    icon: '🏢',
    title: 'RPO Services',
    shortDesc: 'Outsource your entire recruitment function to our expert team for improved efficiency.',
    heroDesc: 'Transform your recruitment with our Recruitment Process Outsourcing solutions. We become an extension of your HR team, delivering consistent quality at reduced cost.',
    features: [
      { title: 'End-to-End RPO', desc: 'Full ownership of your recruitment lifecycle from sourcing to onboarding.' },
      { title: 'Recruitment Analytics', desc: 'Data-driven insights to optimize hiring metrics and reduce time-to-fill.' },
      { title: 'Employer Branding', desc: 'Strengthen your employer value proposition to attract top talent.' },
    ],
    process: [
      { step: '01', title: 'Current State Analysis', desc: 'Audit existing recruitment processes and identify improvement areas.' },
      { step: '02', title: 'Solution Design', desc: 'Custom RPO model tailored to your organizational structure.' },
      { step: '03', title: 'Implementation', desc: 'Seamless transition with dedicated recruitment team and technology.' },
      { step: '04', title: 'Continuous Optimization', desc: 'Regular reviews and improvements based on KPIs and feedback.' },
    ],
    stats: [
      { value: '40%', label: 'Cost Reduction' },
      { value: '60%', label: 'Faster Hiring' },
      { value: '35%', label: 'Quality Improvement' },
      { value: '30+', label: 'RPO Clients' },
    ],
  },
  {
    slug: 'career-coaching',
    icon: '💼',
    title: 'Career Coaching',
    shortDesc: 'Professional guidance to help you navigate your career path and achieve your goals.',
    heroDesc: 'Invest in your career growth with personalized coaching from industry experts. Whether you are transitioning roles or aiming for the next level, we guide your journey.',
    features: [
      { title: 'Resume Review', desc: 'Expert analysis and optimization of your resume and LinkedIn profile.' },
      { title: 'Interview Prep', desc: 'Mock interviews and strategies for handling any interview format.' },
      { title: 'Salary Negotiation', desc: 'Data-backed negotiation tactics to maximize your compensation.' },
    ],
    process: [
      { step: '01', title: 'Career Assessment', desc: 'Evaluate your skills, goals, and market positioning.' },
      { step: '02', title: 'Strategy Development', desc: 'Create a personalized action plan with clear milestones.' },
      { step: '03', title: 'Skill Building', desc: 'Targeted coaching on areas that need improvement.' },
      { step: '04', title: 'Job Search Support', desc: 'Active support through applications, interviews, and offers.' },
    ],
    stats: [
      { value: '800+', label: 'Careers Enhanced' },
      { value: '30%', label: 'Salary Increase' },
      { value: '90%', label: 'Interview Success' },
      { value: '4.9/5', label: 'Client Rating' },
    ],
  },
  {
    slug: 'training-programs',
    icon: '🎓',
    title: 'Training Programs',
    shortDesc: 'Skill development programs to prepare candidates for in-demand roles.',
    heroDesc: 'Bridge the skills gap with our comprehensive training programs. From technical certifications to soft skills, we prepare you for success in today\'s competitive job market.',
    features: [
      { title: 'Technical Training', desc: 'Hands-on training in the latest technologies and methodologies.' },
      { title: 'Soft Skills Workshop', desc: 'Communication, leadership, and teamwork development.' },
      { title: 'Certification Prep', desc: 'Exam preparation for industry-recognized certifications.' },
    ],
    process: [
      { step: '01', title: 'Skills Gap Analysis', desc: 'Identify current capabilities versus market demands.' },
      { step: '02', title: 'Learning Path Design', desc: 'Customized curriculum aligned with career objectives.' },
      { step: '03', title: 'Training Delivery', desc: 'Interactive sessions with expert instructors and hands-on projects.' },
      { step: '04', title: 'Career Placement', desc: 'Job placement assistance upon program completion.' },
    ],
    stats: [
      { value: '1,500+', label: 'Graduates' },
      { value: '85%', label: 'Placement Rate' },
      { value: '20+', label: 'Programs Available' },
      { value: '95%', label: 'Completion Rate' },
    ],
  },
];

function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    notFound();
  }

  return (
    <InnerLayout title={service.title} subtitle={service.shortDesc}>
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-purple-50 via-white to-green-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-20 h-20 bg-[#5B4FD6]/10 rounded-2xl flex items-center justify-center text-5xl mb-6">
                {service.icon}
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mb-6">{service.title}</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">{service.heroDesc}</p>
              <Link href="/contact" className="inline-flex items-center gap-2 bg-[#5B4FD6] text-white px-8 py-3 rounded-lg font-medium hover:bg-[#4A3FC5] transition-colors">
                Get Started <span>→</span>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {service.stats.map((stat, i) => (
                <div key={i} className="bg-white rounded-xl p-6 border border-gray-100 text-center">
                  <div className="text-3xl font-bold text-[#5B4FD6] mb-2">{stat.value}</div>
                  <div className="text-sm text-gray-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-[#5B4FD6] text-sm font-semibold uppercase tracking-wider">What We Offer</span>
            <h2 className="text-3xl font-bold text-[#1a1a2e] mt-3">Key Features</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {service.features.map((feature, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-100 p-8 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-[#5B4FD6]/10 rounded-xl flex items-center justify-center text-[#5B4FD6] mb-4">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-[#1a1a2e] mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-[#5B4FD6] text-sm font-semibold uppercase tracking-wider">How It Works</span>
            <h2 className="text-3xl font-bold text-[#1a1a2e] mt-3">Our Process</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {service.process.map((step, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 bg-[#5B4FD6] rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="text-lg font-bold text-[#1a1a2e] mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#5B4FD6]">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Get Started?</h2>
          <p className="text-white/80 mb-6">Contact us today to learn how our {service.title.toLowerCase()} can help you achieve your goals.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 bg-white text-[#5B4FD6] px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors">
              Contact Us <span>→</span>
            </Link>
            <Link href="/services" className="inline-flex items-center justify-center gap-2 border-2 border-white text-white px-8 py-3 rounded-lg font-medium hover:bg-white/10 transition-colors">
              View All Services
            </Link>
          </div>
        </div>
      </section>
    </InnerLayout>
  );
}
