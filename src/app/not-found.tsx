import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-green-50 flex items-center justify-center px-4">
      <div className="text-center">
        <div className="text-9xl font-bold text-[#5B4FD6] mb-4">404</div>
        <h1 className="text-3xl font-bold text-[#1a1a2e] mb-4">Page Not Found</h1>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          Oops! The page you're looking for doesn't exist or has been moved.
        </p>
        <Link href="/" className="inline-flex items-center gap-2 bg-[#5B4FD6] text-white px-8 py-3 rounded-lg font-medium hover:bg-[#4A3FC5] transition-colors">
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}
