'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import InnerLayout from '@/components/InnerLayout';
import Link from 'next/link';
import Image from 'next/image';

const allPosts = [
  { title: '10 Resume Updates That Improve Interview Response Rates', category: 'Career', date: '15 Apr', image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600&h=400&fit=crop', comments: 12, readTime: '5 Min Read', excerpt: 'A concise checklist to help your resume stand out to recruiters and hiring managers.' },
  { title: 'Remote Hiring in 2026: What U.S. Teams Need to Know', category: 'Hiring', date: '22 Mar', image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop', comments: 68, readTime: '8 Min Read', excerpt: 'Key remote hiring trends, policy shifts, and practical steps for better outcomes.' },
  { title: 'Top 5 Skills U.S. Employers Prioritize in Software Hiring', category: 'Tech', date: '10 Feb', image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop', comments: 25, readTime: '6 Min Read', excerpt: 'A focused breakdown of technical and collaboration skills that matter most.' },
  { title: 'How to Ace Your Virtual Interview in 2026', category: 'Career', date: '5 Feb', image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600&h=400&fit=crop', comments: 34, readTime: '4 Min Read', excerpt: 'Essential tips for making a great impression in video interviews.' },
  { title: 'The Future of AI in Recruitment', category: 'Tech', date: '28 Jan', image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop', comments: 56, readTime: '7 Min Read', excerpt: 'How artificial intelligence is transforming the hiring landscape.' },
  { title: 'Building a Diverse Workforce: Best Practices', category: 'Hiring', date: '15 Jan', image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop', comments: 42, readTime: '5 Min Read', excerpt: 'Strategies for creating inclusive hiring practices that attract diverse talent.' },
];

const categories = ['All', 'Career', 'Hiring', 'Tech'];

export default function InsightsPage() {
  return <Suspense fallback={null}><InsightsPageInner /></Suspense>;
}

function InsightsPageInner() {
  const searchParams = useSearchParams();
  const theme = (searchParams.get('theme') as 'v1' | 'v2' | 'v3') || 'v1';
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredPosts = activeCategory === 'All' ? allPosts : allPosts.filter(p => p.category === activeCategory);

  return (
    <InnerLayout title="Career & Hiring Insights" subtitle="Practical guides for candidates and employers across the U.S. market" theme={theme}>
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-3 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === cat
                    ? 'bg-[#5B4FD6] text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, i) => (
              <Link key={i} href="/insights/insight-detail" className="block group">
                <div className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all">
                  <div className="relative h-48">
                    <Image src={post.image} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-4 left-4 bg-[#5B4FD6] text-white text-xs px-3 py-1 rounded-full">{post.category}</div>
                    <div className="absolute top-4 right-4 bg-white text-[#1a1a2e] text-xs px-3 py-1 rounded-full font-bold">{post.date}</div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                      <span>👤 Admin</span>
                      <span>💬 {post.comments} Comments</span>
                      <span>⏱ {post.readTime}</span>
                    </div>
                    <h3 className="font-bold text-[#1a1a2e] mb-2 group-hover:text-[#5B4FD6]">{post.title}</h3>
                    <p className="text-sm text-gray-600 mb-4">{post.excerpt}</p>
                    <span className="text-sm text-[#5B4FD6] font-medium flex items-center gap-1">
                      Continue Reading <span>→</span>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center gap-2 mt-12">
            <button className="w-10 h-10 bg-[#5B4FD6] text-white rounded-lg font-medium">1</button>
            <button className="w-10 h-10 bg-gray-100 text-gray-600 rounded-lg font-medium hover:bg-gray-200">2</button>
            <button className="w-10 h-10 bg-gray-100 text-gray-600 rounded-lg font-medium hover:bg-gray-200">3</button>
          </div>
        </div>
      </section>
    </InnerLayout>
  );
}
