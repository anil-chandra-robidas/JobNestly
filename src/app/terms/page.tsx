'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import InnerLayout from '@/components/InnerLayout';

export default function TermsPage() {
  return <Suspense fallback={null}><TermsPageInner /></Suspense>;
}

function TermsPageInner() {
  const searchParams = useSearchParams();
  const theme = (searchParams.get('theme') as 'v1' | 'v2' | 'v3') || 'v1';

  return (
    <InnerLayout title="Terms & Conditions" subtitle="Last updated: April 15, 2026" theme={theme}>
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-2xl border border-gray-100 p-8 md:p-12">
            <div className="prose max-w-none">
              <h2 className="text-2xl font-bold text-[#1a1a2e] mb-4">1. Acceptance of Terms</h2>
              <p className="text-gray-600 mb-4">
                By accessing or using JobNestly, you agree to be bound by these Terms & Conditions. If you do not agree to these terms, please do not use our platform.
              </p>

              <h2 className="text-2xl font-bold text-[#1a1a2e] mb-4 mt-8">2. User Accounts</h2>
              <p className="text-gray-600 mb-4">
                You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to notify us immediately of any unauthorized use.
              </p>

              <h2 className="text-2xl font-bold text-[#1a1a2e] mb-4 mt-8">3. Job Listings</h2>
              <p className="text-gray-600 mb-4">
                Employers are responsible for the accuracy and legality of their job listings. JobNestly does not guarantee employment outcomes and is not party to any employment relationships.
              </p>

              <h2 className="text-2xl font-bold text-[#1a1a2e] mb-4 mt-8">4. Prohibited Activities</h2>
              <p className="text-gray-600 mb-4">
                You may not use our platform for any unlawful purpose, to solicit business for competitors, or to harass, abuse, or harm others.
              </p>

              <h2 className="text-2xl font-bold text-[#1a1a2e] mb-4 mt-8">5. Intellectual Property</h2>
              <p className="text-gray-600 mb-4">
                All content on JobNestly, including text, graphics, logos, and software, is the property of JobNestly or its licensors and is protected by copyright and trademark laws.
              </p>

              <h2 className="text-2xl font-bold text-[#1a1a2e] mb-4 mt-8">6. Limitation of Liability</h2>
              <p className="text-gray-600">
                JobNestly shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our platform.
              </p>
            </div>
          </div>
        </div>
      </section>
    </InnerLayout>
  );
}
