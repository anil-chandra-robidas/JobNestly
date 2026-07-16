'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import InnerLayout from '@/components/InnerLayout';
import Image from 'next/image';
import Link from 'next/link';

const relatedPosts = [
  { title: 'Remote Hiring in 2026: What U.S. Teams Need to Know', category: 'Hiring', date: '22 Mar', image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop' },
  { title: 'Top 5 Skills U.S. Employers Prioritize in Software Hiring', category: 'Tech', date: '10 Feb', image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop' },
];

export default function InsightDetailPage() {
  return <Suspense fallback={null}><InsightDetailPageInner /></Suspense>;
}

function InsightDetailPageInner() {
  const searchParams = useSearchParams();
  const theme = (searchParams.get('theme') as 'v1' | 'v2' | 'v3') || 'v1';

  return (
    <InnerLayout title="10 Resume Updates That Improve Interview Response Rates" subtitle="Career · 5 Min Read · April 15, 2026" theme={theme}>
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden mb-8">
            <Image src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600&h=400&fit=crop" alt="Blog post" fill className="object-cover" />
          </div>

          <article className="prose max-w-none">
            <p className="text-lg text-gray-600 mb-6">
              Your resume is often the first impression you make on a potential employer. In today&apos;s competitive job market, having a resume that stands out can be the difference between landing an interview and being overlooked. Here are 10 essential updates to improve your interview response rates.
            </p>

            <h2 className="text-2xl font-bold text-[#1a1a2e] mt-8 mb-4">1. Tailor Your Resume for Each Application</h2>
            <p className="text-gray-600 mb-4">
              Generic resumes get generic results. Take the time to customize your resume for each position you apply for. Mirror the language used in the job description and highlight the most relevant experience and skills.
            </p>

            <h2 className="text-2xl font-bold text-[#1a1a2e] mt-8 mb-4">2. Lead with a Strong Professional Summary</h2>
            <p className="text-gray-600 mb-4">
              Replace the outdated &quot;Objective&quot; section with a compelling professional summary. This 3-4 sentence overview should highlight your key achievements, years of experience, and the value you bring to potential employers.
            </p>

            <h2 className="text-2xl font-bold text-[#1a1a2e] mt-8 mb-4">3. Quantify Your Achievements</h2>
            <p className="text-gray-600 mb-4">
              Numbers speak louder than words. Instead of saying you &quot;improved sales,&quot; say you &quot;increased sales by 35% over 6 months.&quot; Quantified achievements are more memorable and demonstrate tangible impact.
            </p>

            <h2 className="text-2xl font-bold text-[#1a1a2e] mt-8 mb-4">4. Use Action Verbs</h2>
            <p className="text-gray-600 mb-4">
              Start each bullet point with strong action verbs like &quot;Led,&quot; &quot;Developed,&quot; &quot;Implemented,&quot; or &quot;Optimized.&quot; This makes your experience sound more dynamic and results-oriented.
            </p>

            <div className="bg-gray-50 rounded-xl p-6 my-8">
              <h3 className="font-bold text-[#1a1a2e] mb-3">Key Takeaways</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2"><span className="text-[#5B4FD6]">•</span> Tailor your resume for each job application</li>
                <li className="flex items-start gap-2"><span className="text-[#5B4FD6]">•</span> Lead with a compelling professional summary</li>
                <li className="flex items-start gap-2"><span className="text-[#5B4FD6]">•</span> Quantify achievements with specific numbers</li>
                <li className="flex items-start gap-2"><span className="text-[#5B4FD6]">•</span> Use strong action verbs to start bullet points</li>
              </ul>
            </div>

            <h2 className="text-2xl font-bold text-[#1a1a2e] mt-8 mb-4">5. Optimize for ATS Systems</h2>
            <p className="text-gray-600 mb-4">
              Many companies use Applicant Tracking Systems (ATS) to filter resumes before a human sees them. Use keywords from the job description and avoid complex formatting that might confuse the system.
            </p>
          </article>

          {/* Author Box */}
          <div className="bg-gray-50 rounded-xl p-6 mt-8 flex items-center gap-4">
            <Image src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face" alt="Author" width={64} height={64} className="rounded-full object-cover" />
            <div>
              <div className="font-bold text-[#1a1a2e]">Sarah Johnson</div>
              <div className="text-sm text-gray-500">Career Expert at JobNestly</div>
            </div>
          </div>

          {/* Related Posts */}
          <div className="mt-12">
            <h3 className="text-xl font-bold text-[#1a1a2e] mb-6">Related Articles</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedPosts.map((post, i) => (
                <Link key={i} href="/insights/insight-detail" className="flex gap-4 p-4 bg-white rounded-xl border border-gray-100 hover:shadow-lg transition-all">
                  <div className="relative w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                    <Image src={post.image} alt={post.title} fill className="object-cover" />
                  </div>
                  <div>
                    <span className="text-xs text-[#5B4FD6] font-medium">{post.category}</span>
                    <h4 className="font-bold text-[#1a1a2e] mt-1 line-clamp-2">{post.title}</h4>
                    <span className="text-xs text-gray-500">{post.date}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </InnerLayout>
  );
}
