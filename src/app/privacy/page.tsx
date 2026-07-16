'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import InnerLayout from '@/components/InnerLayout';

export default function PrivacyPage() {
  return <Suspense fallback={null}><PrivacyPageInner /></Suspense>;
}

function PrivacyPageInner() {
  const searchParams = useSearchParams();
  const theme = (searchParams.get('theme') as 'v1' | 'v2' | 'v3') || 'v1';

  return (
    <InnerLayout title="Privacy Policy" subtitle="Last updated: April 15, 2026" theme={theme}>
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-2xl border border-gray-100 p-8 md:p-12">
            <div className="prose max-w-none">
              <h2 className="text-2xl font-bold text-[#1a1a2e] mb-4">1. Information We Collect</h2>
              <p className="text-gray-600 mb-4">
                We collect information you provide directly to us, such as when you create an account, apply for a job, or contact us. This may include your name, email address, phone number, resume, and work history.
              </p>

              <h2 className="text-2xl font-bold text-[#1a1a2e] mb-4 mt-8">2. How We Use Your Information</h2>
              <p className="text-gray-600 mb-4">
                We use the information we collect to provide and improve our services, process job applications, communicate with you, and personalize your experience on our platform.
              </p>

              <h2 className="text-2xl font-bold text-[#1a1a2e] mb-4 mt-8">3. Information Sharing</h2>
              <p className="text-gray-600 mb-4">
                We may share your information with employers when you apply for a job, with service providers who assist us in operating our platform, and as required by law.
              </p>

              <h2 className="text-2xl font-bold text-[#1a1a2e] mb-4 mt-8">4. Data Security</h2>
              <p className="text-gray-600 mb-4">
                We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
              </p>

              <h2 className="text-2xl font-bold text-[#1a1a2e] mb-4 mt-8">5. Your Rights</h2>
              <p className="text-gray-600 mb-4">
                You have the right to access, correct, or delete your personal information. You may also opt out of certain communications from us.
              </p>

              <h2 className="text-2xl font-bold text-[#1a1a2e] mb-4 mt-8">6. Contact Us</h2>
              <p className="text-gray-600">
                If you have any questions about this Privacy Policy, please contact us at privacy@jobnestly.com or +1 (800) 555-0199.
              </p>
            </div>
          </div>
        </div>
      </section>
    </InnerLayout>
  );
}
