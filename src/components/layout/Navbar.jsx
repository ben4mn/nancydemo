import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import useScrollPosition from '../../hooks/useScrollPosition'
import MobileMenu from './MobileMenu'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const scrolled = useScrollPosition(50)
  const { pathname } = useLocation()

  const isHome = pathname === '/'
  const isTransparent = isHome && !scrolled

  const navBg = isTransparent
    ? 'bg-transparent'
    : 'bg-navy-700/95 backdrop-blur-md'

  function linkClass(path) {
    const active = pathname === path ? 'text-teal-400' : 'text-white'
    return `${active} hover:text-teal-400 transition-colors`
  }

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${navBg}`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Brand */}
          <Link
            to="/"
            className="font-serif text-xl text-white uppercase tracking-wider"
          >
            Nancy Clark
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-7 font-sans text-xs uppercase tracking-[0.15em] font-semibold">
            {/* Properties with dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <Link
                to="/properties"
                className={`${linkClass('/properties')} flex items-center gap-1`}
              >
                Properties
                <svg
                  className={`w-3 h-3 transition-transform duration-200 ${
                    dropdownOpen ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </Link>

              {/* Dropdown */}
              <div
                className={`absolute top-full left-0 mt-2 w-48 bg-white rounded shadow-lg overflow-hidden transition-all duration-200 ${
                  dropdownOpen
                    ? 'opacity-100 visible translate-y-0'
                    : 'opacity-0 invisible -translate-y-1'
                }`}
              >
                <Link
                  to="/properties"
                  className="block px-5 py-3 text-xs font-sans uppercase tracking-[0.15em] font-semibold text-gray-800 hover:bg-cream-100 transition-colors"
                >
                  Featured Listings
                </Link>
                <Link
                  to="/sold"
                  className="block px-5 py-3 text-xs font-sans uppercase tracking-[0.15em] font-semibold text-gray-800 hover:bg-cream-100 transition-colors"
                >
                  Sold Listings
                </Link>
              </div>
            </div>

            <Link to="/buyers-guide" className={linkClass('/buyers-guide')}>
              Buy With Us
            </Link>

            <Link to="/sellers-guide" className={linkClass('/sellers-guide')}>
              Sell With Us
            </Link>

            <Link to="/neighborhoods" className={linkClass('/neighborhoods')}>
              Neighborhoods
            </Link>

            <Link to="/contact" className={linkClass('/contact')}>
              Contact Us
            </Link>

            {/* Phone */}
            <a
              href="tel:4065799190"
              className="text-rose-300 hover:text-rose-200 transition-colors flex items-center gap-1.5"
            >
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                />
              </svg>
              (406) 579-9190
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden text-white hover:text-teal-400 transition-colors"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  )
}
