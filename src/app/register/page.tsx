'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import InnerLayout from '@/components/InnerLayout';
import Link from 'next/link';

export default function RegisterPage() {
  return <Suspense fallback={null}><RegisterPageInner /></Suspense>;
}

function RegisterPageInner() {
  const searchParams = useSearchParams();
  const theme = (searchParams.get('theme') as 'v1' | 'v2' | 'v3') || 'v1';
  const [isLogin, setIsLogin] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  return (
    <InnerLayout title={isLogin ? 'Welcome Back' : 'Create Account'} subtitle={isLogin ? 'Sign in to access your dashboard' : 'Join JobNestly to start your hiring journey'} theme={theme}>
      <section className="py-20">
        <div className="max-w-md mx-auto px-4">
          <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-lg">
            {/* Toggle */}
            <div className="flex bg-gray-100 rounded-lg p-1 mb-8">
              <button
                onClick={() => setIsLogin(false)}
                className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors ${!isLogin ? 'bg-[#5B4FD6] text-white' : 'text-gray-600'}`}
              >
                Register
              </button>
              <button
                onClick={() => setIsLogin(true)}
                className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors ${isLogin ? 'bg-[#5B4FD6] text-white' : 'text-gray-600'}`}
              >
                Login
              </button>
            </div>

            {isLogin ? (
              /* Login Form */
              <div>
                <input
                  type="email"
                  placeholder="✉ Email Address"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5B4FD6] mb-4"
                />
                <input
                  type="password"
                  placeholder="🔒 Password"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5B4FD6] mb-4"
                />
                <div className="flex items-center justify-between mb-6">
                  <label className="flex items-center gap-2 text-sm text-gray-600">
                    <input type="checkbox" className="rounded" /> Remember me
                  </label>
                  <Link href="/" className="text-sm text-[#5B4FD6] hover:underline">Forgot password?</Link>
                </div>
                <button className="w-full bg-[#5B4FD6] text-white py-3 rounded-lg font-medium hover:bg-[#4A3FC5] transition-colors">
                  Sign In →
                </button>
              </div>
            ) : (
              /* Register Form */
              <div>
                <input
                  type="text"
                  placeholder="👤 Full Name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5B4FD6] mb-4"
                />
                <input
                  type="email"
                  placeholder="✉ Email Address"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5B4FD6] mb-4"
                />
                <input
                  type="password"
                  placeholder="🔒 Password"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5B4FD6] mb-4"
                />
                <label className="flex items-center gap-2 text-sm text-gray-600 mb-6">
                  <input type="checkbox" className="rounded" /> I agree to the <Link href="/terms" className="text-[#5B4FD6] hover:underline">Terms & Conditions</Link>
                </label>
                <button className="w-full bg-[#5B4FD6] text-white py-3 rounded-lg font-medium hover:bg-[#4A3FC5] transition-colors">
                  Create Account →
                </button>
              </div>
            )}

            {/* Social Login */}
            <div className="mt-6 pt-6 border-t border-gray-100">
              <p className="text-center text-sm text-gray-500 mb-4">Or continue with</p>
              <div className="flex gap-3">
                <button className="flex-1 border border-gray-200 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                  Google
                </button>
                <button className="flex-1 border border-gray-200 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                  LinkedIn
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </InnerLayout>
  );
}
