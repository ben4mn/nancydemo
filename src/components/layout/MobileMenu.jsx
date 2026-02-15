import { useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function MobileMenu({ isOpen, onClose }) {
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('overflow-hidden')
    } else {
      document.body.classList.remove('overflow-hidden')
    }

    return () => document.body.classList.remove('overflow-hidden')
  }, [isOpen])

  return (
    <div
      className={`fixed inset-0 z-[60] bg-navy-900/98 transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 text-white hover:text-teal-400 transition-colors"
        aria-label="Close menu"
      >
        <svg
          className="w-7 h-7"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>

      {/* Nav links */}
      <nav className="flex flex-col items-center justify-center h-full gap-8">
        <Link
          to="/properties"
          onClick={onClose}
          className="font-serif text-2xl text-white uppercase tracking-wider hover:text-teal-400 transition-colors"
        >
          Properties
        </Link>
        <div className="flex flex-col items-center gap-3">
          <Link
            to="/properties"
            onClick={onClose}
            className="text-sm font-sans text-gray-400 uppercase tracking-[0.15em] hover:text-white transition-colors"
          >
            Featured Listings
          </Link>
          <Link
            to="/sold"
            onClick={onClose}
            className="text-sm font-sans text-gray-400 uppercase tracking-[0.15em] hover:text-white transition-colors"
          >
            Sold Listings
          </Link>
        </div>

        <Link
          to="/buyers-guide"
          onClick={onClose}
          className="font-serif text-2xl text-white uppercase tracking-wider hover:text-teal-400 transition-colors"
        >
          Buy With Us
        </Link>

        <Link
          to="/sellers-guide"
          onClick={onClose}
          className="font-serif text-2xl text-white uppercase tracking-wider hover:text-teal-400 transition-colors"
        >
          Sell With Us
        </Link>

        <Link
          to="/neighborhoods"
          onClick={onClose}
          className="font-serif text-2xl text-white uppercase tracking-wider hover:text-teal-400 transition-colors"
        >
          Neighborhoods
        </Link>

        <Link
          to="/contact"
          onClick={onClose}
          className="font-serif text-2xl text-white uppercase tracking-wider hover:text-teal-400 transition-colors"
        >
          Contact Us
        </Link>

        {/* Phone number */}
        <a
          href="tel:4065799190"
          className="mt-4 font-sans text-lg text-rose-300 hover:text-rose-200 tracking-wider transition-colors"
        >
          (406) 579-9190
        </a>
      </nav>
    </div>
  )
}
