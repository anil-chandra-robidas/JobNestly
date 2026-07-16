'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import CompanyLogo from '@/components/CompanyLogo';
import { Job } from '@/lib/types';
import Link from 'next/link';

export default function JobDetail() {
  const params = useParams();
  const router = useRouter();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchJob = async () => {
      const response = await fetch(`/api/jobs/${params.id}`);
      if (response.ok) {
        const data = await response.json();
        setJob(data);
      }
      setLoading(false);
    };
    fetchJob();
  }, [params.id]);

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this job?')) return;

    setDeleting(true);
    const response = await fetch(`/api/jobs/${params.id}`, {
      method: 'DELETE',
    });

    if (response.ok) {
      router.push('/');
    }
    setDeleting(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F9FAFB] flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-2 border-blue-600 border-t-transparent" />
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-[#F9FAFB] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-3">Job not found</h2>
          <Link href="/" className="text-blue-600 hover:underline text-sm">
            &larr; Back to all jobs
          </Link>
        </div>
      </div>
    );
  }

  const typeConfig: Record<string, { bg: string; text: string }> = {
    'Full-time': { bg: 'bg-green-50', text: 'text-green-700' },
    'Part-time': { bg: 'bg-blue-50', text: 'text-blue-700' },
    Contract: { bg: 'bg-amber-50', text: 'text-amber-700' },
    Remote: { bg: 'bg-purple-50', text: 'text-purple-700' },
  };

  const config = typeConfig[job.type] || typeConfig['Full-time'];

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <span className="text-xl font-bold text-gray-900">Job<span className="text-blue-600">Board</span></span>
            </Link>
            <Link href="/" className="text-sm text-gray-500 hover:text-blue-600">
              &larr; Back to Jobs
            </Link>
          </div>
        </div>
      </header>

      {/* Job Details */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          {/* Job Header */}
          <div className="border-b border-gray-100 p-6">
            <div className="flex items-start gap-4">
              <CompanyLogo logo={job.company_logo} company={job.company} size="lg" />
              <div className="flex-1">
                <h1 className="text-2xl font-bold text-gray-900">{job.title}</h1>
                <p className="text-gray-600 mt-1">{job.company}</p>
                <div className="flex flex-wrap items-center gap-3 mt-3">
                  <span className="inline-flex items-center gap-1 text-sm text-gray-500">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                    {job.location}
                  </span>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium ${config.bg} ${config.text}`}>
                    {job.type}
                  </span>
                  <span className="text-sm font-semibold text-gray-900">{job.salary}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Job Content */}
          <div className="p-6">
            {/* Description */}
            <div className="mb-6">
              <h2 className="text-base font-semibold text-gray-900 mb-3 pb-2 border-b border-gray-100">
                Job Description
              </h2>
              <div className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">
                {job.description}
              </div>
            </div>

            {/* Requirements */}
            <div className="mb-6">
              <h2 className="text-base font-semibold text-gray-900 mb-3 pb-2 border-b border-gray-100">
                Requirements
              </h2>
              <div className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">
                {job.requirements}
              </div>
            </div>

            {/* Posted Date */}
            <div className="text-xs text-gray-400 mb-6">
              Posted on{' '}
              {new Date(job.created_at).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4 border-t border-gray-100">
              <button className="flex-1 bg-blue-600 text-white py-2.5 px-4 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors">
                Apply Now
              </button>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="px-4 py-2.5 border border-red-200 text-red-600 rounded-md text-sm font-medium hover:bg-red-50 transition-colors disabled:opacity-50"
              >
                {deleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
