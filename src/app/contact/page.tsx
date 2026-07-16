'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import InnerLayout from '@/components/InnerLayout';
import Link from 'next/link';

const contactCards = [
  { icon: '📞', title: 'Call Us', detail: '+1 (800) 555-0199', sub: 'Mon - Fri, 9am - 6pm EST', href: 'tel:+18005550199' },
  { icon: '✉', title: 'Email Us', detail: 'hello@JobNestly.com', sub: 'We reply within 24 hours', href: 'mailto:hello@JobNestly.com' },
  { icon: '📍', title: 'Visit Us', detail: '3860 Commercial St, New York', sub: 'Walk-ins welcome', href: '#' },
  { icon: '💬', title: 'Live Chat', detail: 'Chat with our team', sub: 'Available 24/7', href: '#' },
];

const offices = [
  { city: 'New York', address: '3860 Commercial Street, New York, NY 10001', phone: '+1 (800) 555-0199', isMain: true },
  { city: 'San Francisco', address: '525 Market Street, Suite 2100, San Francisco, CA 94105', phone: '+1 (415) 555-0199', isMain: false },
  { city: 'Austin', address: '300 Congress Avenue, Suite 400, Austin, TX 78701', phone: '+1 (512) 555-0199', isMain: false },
];

const faqs = [
  { q: 'How quickly will I receive a response?', a: 'We respond to all inquiries within 24 hours during business days. For urgent matters, call us directly or use our live chat.' },
  { q: 'Do you offer free consultations?', a: 'Yes! We offer a free 30-minute consultation for new clients to discuss your hiring needs and how we can help.' },
  { q: 'What industries do you serve?', a: 'We serve Technology, Healthcare, Finance, Manufacturing, Retail, and Energy sectors across the United States.' },
  { q: 'Can I visit your office without an appointment?', a: 'Walk-ins are welcome at our New York headquarters during business hours. For other offices, we recommend scheduling an appointment.' },
];

const testimonials = [
  { name: 'Sarah Mitchell', role: 'Software Engineer', text: 'JobNestly made my job search so much easier. I found my dream position within two weeks and the whole process was smooth and professional.', avatar: 'SM' },
  { name: 'James Rodriguez', role: 'HR Director', text: 'As an employer, posting jobs and finding qualified candidates has never been easier. The platform connects us with truly talented professionals.', avatar: 'JR' },
  { name: 'Emily Kim', role: 'Product Manager', text: 'The support team is incredible. They helped me optimize my profile and within days I was getting interview requests from top companies.', avatar: 'EK' },
];

export default function ContactPage() {
  return <Suspense fallback={null}><ContactPageInner /></Suspense>;
}

function ContactPageInner() {
  const searchParams = useSearchParams();
  const theme = (searchParams.get('theme') as 'v1' | 'v2' | 'v3') || 'v1';
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', phone: '', subject: '', message: '', type: 'general',
  });
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <InnerLayout title="Contact Us" subtitle="Questions about hiring or job search? Our team is ready to help." theme={theme}>
      {/* Contact Info Cards */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {contactCards.map((card, i) => (
              <a key={i} href={card.href} className="bg-white rounded-2xl border border-gray-100 p-6 text-center hover:shadow-lg hover:border-[#5B4FD6]/20 transition-all group">
                <div className="w-14 h-14 bg-[#5B4FD6]/10 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4 group-hover:bg-[#5B4FD6] group-hover:text-white transition-colors">{card.icon}</div>
                <h3 className="font-bold text-[#1a1a2e] mb-1">{card.title}</h3>
                <p className="text-[#5B4FD6] font-semibold text-sm">{card.detail}</p>
                <p className="text-gray-500 text-xs mt-1">{card.sub}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form + Details */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Form */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-2xl border border-gray-100 p-8">
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-[#1a1a2e] mb-2">Send a Message</h3>
                  <p className="text-gray-500 text-sm">Fill out the form and we will get back to you within 24 hours.</p>
                </div>

                <form className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">First Name *</label>
                      <input type="text" placeholder="John" value={formData.firstName} onChange={(e) => setFormData({...formData, firstName: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5B4FD6] focus:border-transparent transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Last Name *</label>
                      <input type="text" placeholder="Doe" value={formData.lastName} onChange={(e) => setFormData({...formData, lastName: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5B4FD6] focus:border-transparent transition-all" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address *</label>
                      <input type="email" placeholder="john@example.com" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5B4FD6] focus:border-transparent transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number</label>
                      <input type="tel" placeholder="+1 (555) 000-0000" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5B4FD6] focus:border-transparent transition-all" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">I am a *</label>
                      <select value={formData.type} onChange={(e) => setFormData({...formData, type: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5B4FD6] focus:border-transparent transition-all appearance-none bg-white">
                        <option value="general">General Inquiry</option>
                        <option value="employer">Employer</option>
                        <option value="candidate">Job Seeker</option>
                        <option value="partner">Partner</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Subject *</label>
                      <input type="text" placeholder="How can we help you?" value={formData.subject} onChange={(e) => setFormData({...formData, subject: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5B4FD6] focus:border-transparent transition-all" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Message *</label>
                    <textarea placeholder="Tell us more about your inquiry..." rows={5} value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5B4FD6] focus:border-transparent transition-all resize-none"></textarea>
                  </div>

                  <button type="submit" className="w-full bg-[#5B4FD6] text-white py-3.5 rounded-xl font-semibold hover:bg-[#4A3FC5] transition-colors flex items-center justify-center gap-2">
                    Send Message
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                  </button>
                </form>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-6">
              {/* Contact Info */}
              <div className="bg-[#1a1a2e] rounded-2xl p-8 text-white">
                <h3 className="text-xl font-bold mb-2">Get in Touch</h3>
                <p className="text-gray-400 text-sm mb-6">We would love to hear from you. Reach out through any of the channels below.</p>
                <div className="space-y-4">
                  <a href="tel:+18005550199" className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/5 hover:border-[#5B4FD6]/50 transition-all group">
                    <div className="w-10 h-10 bg-[#5B4FD6]/20 rounded-lg flex items-center justify-center text-lg">📞</div>
                    <div>
                      <div className="text-xs text-gray-500 uppercase tracking-wider">Phone</div>
                      <div className="text-sm font-medium group-hover:text-[#8B7FF0] transition-colors">+1 (800) 555-0199</div>
                    </div>
                  </a>
                  <a href="mailto:hello@JobNestly.com" className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/5 hover:border-[#5B4FD6]/50 transition-all group">
                    <div className="w-10 h-10 bg-[#5B4FD6]/20 rounded-lg flex items-center justify-center text-lg">✉</div>
                    <div>
                      <div className="text-xs text-gray-500 uppercase tracking-wider">Email</div>
                      <div className="text-sm font-medium group-hover:text-[#8B7FF0] transition-colors">hello@JobNestly.com</div>
                    </div>
                  </a>
                  <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/5">
                    <div className="w-10 h-10 bg-[#5B4FD6]/20 rounded-lg flex items-center justify-center text-lg">📍</div>
                    <div>
                      <div className="text-xs text-gray-500 uppercase tracking-wider">Address</div>
                      <div className="text-sm font-medium">3860 Commercial St, New York</div>
                    </div>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="mt-6 pt-6 border-t border-white/10">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-sm">🕐</span>
                    <span className="text-sm font-semibold">Business Hours</span>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between"><span className="text-gray-400">Mon - Fri</span><span className="font-medium">9:00 AM - 6:00 PM</span></div>
                    <div className="flex justify-between"><span className="text-gray-400">Saturday</span><span className="font-medium">10:00 AM - 4:00 PM</span></div>
                    <div className="flex justify-between"><span className="text-gray-400">Sunday</span><span className="text-red-400 font-medium">Closed</span></div>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6">
                <h4 className="font-bold text-[#1a1a2e] mb-4">Follow Us</h4>
                <div className="flex gap-3">
                  {['f', '𝕏', 'in', '✉'].map((icon, i) => (
                    <a key={i} href="#" className="w-11 h-11 bg-gray-100 rounded-xl flex items-center justify-center text-gray-500 hover:bg-[#5B4FD6] hover:text-white transition-all">{icon}</a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Office Locations */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <span className="bg-[#5B4FD6]/10 text-[#5B4FD6] text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">Our Offices</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mt-4">Find Us <span className="text-[#5B4FD6]">Anywhere</span></h2>
            <p className="text-gray-500 mt-2">We have offices across the United States</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {offices.map((office, i) => (
              <div key={i} className={`bg-white rounded-2xl p-6 border ${office.isMain ? 'border-[#5B4FD6]/30 ring-2 ring-[#5B4FD6]/10' : 'border-gray-100'} hover:shadow-lg transition-all`}>
                {office.isMain && <span className="bg-[#5B4FD6] text-white text-xs px-2.5 py-1 rounded-full font-medium">Headquarters</span>}
                <h3 className="text-xl font-bold text-[#1a1a2e] mt-3 mb-2">{office.city}</h3>
                <p className="text-gray-500 text-sm mb-3">{office.address}</p>
                <a href={`tel:${office.phone}`} className="text-[#5B4FD6] text-sm font-medium hover:underline">{office.phone}</a>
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
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mt-4">Common Questions</h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-gray-50 rounded-xl overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between p-5 text-left">
                  <span className="font-semibold text-[#1a1a2e] text-sm pr-4">{faq.q}</span>
                  <svg className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openFaq === i && <div className="px-5 pb-5 text-sm text-gray-600 leading-relaxed">{faq.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <span className="bg-[#5B4FD6]/10 text-[#5B4FD6] text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">Testimonials</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mt-4">What Our Users Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow relative">
                <div className="text-5xl text-[#5B4FD6]/10 absolute top-4 right-6">&ldquo;</div>
                <div className="flex gap-1 mb-4">
                  {[1,2,3,4,5].map(s => <svg key={s} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>)}
                </div>
                <p className="text-gray-600 italic mb-6 relative z-10 leading-relaxed">{t.text}</p>
                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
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

      {/* CTA */}
      <section className="py-16 bg-[#5B4FD6]">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Get Started?</h2>
          <p className="text-white/80 mb-6">Join thousands of companies and professionals who trust JobNestly.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/jobs" className="bg-white text-[#5B4FD6] px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">Browse Jobs</Link>
            <Link href="/post-job" className="border-2 border-white/30 text-white px-8 py-3 rounded-lg font-semibold hover:border-white/60 transition-colors">Post a Job</Link>
          </div>
        </div>
      </section>
    </InnerLayout>
  );
}
