'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import InnerLayout from '@/components/InnerLayout';

const plans = [
  { name: 'BASIC PLAN', price: 59.66, features: ['5 Job Posts', 'Standard Support', 'Candidate Database Access', 'Custom Dashboard', 'Email Alerts'], popular: false },
  { name: 'STANDARD PLAN', price: 80, features: ['15 Job Posts', 'Priority Support', 'Featured Listings', 'Advanced Analytics', 'Team Management'], popular: true },
  { name: 'PREMIUM PLAN', price: 140, features: ['Unlimited Job Posts', '24/7 Dedicated Support', 'Global Reach', 'White-labeling', 'API Access'], popular: false },
];

const faqs = [
  { q: 'Can I change my plan later?', a: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately, and we will prorate the difference.' },
  { q: 'Is there a free trial?', a: 'We offer a 14-day free trial on all plans. No credit card required to get started.' },
  { q: 'What payment methods do you accept?', a: 'We accept all major credit cards, PayPal, and wire transfers for annual plans.' },
  { q: 'Can I cancel my subscription?', a: 'Yes, you can cancel at any time. You will continue to have access until the end of your billing period.' },
];

export default function PricingPage() {
  return <Suspense fallback={null}><PricingPageInner /></Suspense>;
}

function PricingPageInner() {
  const searchParams = useSearchParams();
  const theme = (searchParams.get('theme') as 'v1' | 'v2' | 'v3') || 'v1';

  return (
    <InnerLayout title="Pricing Plans" subtitle="Choose a plan that fits your hiring goals and growth stage" theme={theme}>
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan, i) => (
              <div key={i} className={`rounded-2xl p-8 h-full ${plan.popular ? 'bg-[#5B4FD6] text-white ring-4 ring-[#5B4FD6]/20 scale-105' : 'bg-white border border-gray-200'}`}>
                {plan.popular && <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full">POPULAR</span>}
                <h3 className={`text-sm font-bold mt-4 mb-2 ${plan.popular ? 'text-white' : 'text-gray-500'}`}>{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold">${plan.price}</span>
                  <span className={`text-sm ${plan.popular ? 'text-white/70' : 'text-gray-500'}`}> /Month</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feat, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm">
                      <span className="text-[#10B981]">✓</span>
                      <span className={plan.popular ? 'text-white/90' : 'text-gray-600'}>{feat}</span>
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-3 rounded-lg font-medium transition-colors ${plan.popular ? 'bg-white text-[#5B4FD6] hover:bg-gray-100' : 'bg-[#5B4FD6] text-white hover:bg-[#4A3FC5]'}`}>
                  Choose Plan
                </button>
              </div>
            ))}
          </div>

          {/* FAQ */}
          <div className="mt-20 max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-[#1a1a2e]">Frequently Asked <span className="text-[#5B4FD6]">Questions</span></h2>
            </div>
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <div key={i} className="bg-white rounded-xl border border-gray-100 p-6">
                  <h4 className="font-bold text-[#1a1a2e] mb-2">{faq.q}</h4>
                  <p className="text-sm text-gray-600">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </InnerLayout>
  );
}
