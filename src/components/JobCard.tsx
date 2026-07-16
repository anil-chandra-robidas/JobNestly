import Link from 'next/link';
import CompanyLogo from './CompanyLogo';
import { Job } from '@/lib/types';

interface JobCardProps {
  job: Job;
}

const typeConfig: Record<string, { bg: string; text: string }> = {
  'Full-time': { bg: 'bg-[#3b82f6]/10', text: 'text-[#3b82f6]' },
  'Part-time': { bg: 'bg-green-50', text: 'text-green-600' },
  Contract: { bg: 'bg-amber-50', text: 'text-amber-600' },
  Remote: { bg: 'bg-purple-50', text: 'text-purple-600' },
};

export default function JobCard({ job }: JobCardProps) {
  const config = typeConfig[job.type] || typeConfig['Full-time'];

  return (
    <Link href={`/jobs/${job.id}`} className="block group">
      <div className="bg-white rounded-xl border border-gray-100 p-5 transition-all duration-200 hover:shadow-lg hover:border-[#3b82f6]/30">
        <div className="flex items-start gap-4">
          <CompanyLogo logo={job.company_logo} company={job.company} />
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <h3 className="text-base font-semibold text-[#1a1a2e] group-hover:text-[#3b82f6] transition-colors line-clamp-1">
                  {job.title}
                </h3>
                <p className="text-gray-500 text-sm mt-1">{job.company}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-lg font-bold text-[#1a1a2e]">{job.salary}</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3 mt-3">
              <span className="inline-flex items-center gap-1 text-sm text-gray-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                {job.location}
              </span>
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${config.bg} ${config.text}`}>
                {job.type}
              </span>
              <span className="text-sm text-gray-400">
                {new Date(job.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
