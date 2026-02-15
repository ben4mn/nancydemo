import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-cream-100 px-6">
      <h1 className="font-serif text-6xl text-navy-700 uppercase tracking-wider mb-4">404</h1>
      <p className="text-gray-600 text-lg mb-8">The page you're looking for doesn't exist.</p>
      <Link
        to="/"
        className="bg-navy-700 text-white px-8 py-3 uppercase tracking-[0.15em] text-sm font-semibold hover:bg-navy-800 transition-colors"
      >
        Back to Home
      </Link>
    </div>
  )
}
