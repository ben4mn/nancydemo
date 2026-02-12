import { useState, useEffect } from 'react'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Areas', href: '#areas' },
  { label: 'Listings', href: '#listings' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-18">
        <a href="#" className="flex items-center gap-3 group">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-serif font-bold text-sm transition-colors duration-300 ${scrolled ? 'bg-sage-700 text-sage-50' : 'bg-white/20 text-white backdrop-blur-sm'}`}>
            NC
          </div>
          <div>
            <span className={`block text-sm font-semibold tracking-wide transition-colors duration-300 ${scrolled ? 'text-stone-800' : 'text-white'}`}>
              Nancy Clark
            </span>
            <span className={`block text-[10px] uppercase tracking-[0.2em] transition-colors duration-300 ${scrolled ? 'text-stone-400' : 'text-white/70'}`}>
              Real Estate
            </span>
          </div>
        </a>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-8">
          {links.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className={`text-sm font-medium transition-colors duration-300 hover:text-sage-600 ${
                scrolled ? 'text-stone-600' : 'text-white/90'
              }`}
            >
              {label}
            </a>
          ))}
          <a
            href="tel:4065799190"
            className="bg-sage-600 hover:bg-sage-700 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors duration-300"
          >
            (406) 579-9190
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`lg:hidden p-2 rounded-lg transition-colors ${scrolled ? 'text-stone-700' : 'text-white'}`}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 bg-white/95 backdrop-blur-md ${
          mobileOpen ? 'max-h-96 border-t border-stone-100' : 'max-h-0'
        }`}
      >
        <div className="px-6 py-4 space-y-3">
          {links.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              className="block text-stone-600 hover:text-sage-700 font-medium text-sm py-1"
            >
              {label}
            </a>
          ))}
          <a
            href="tel:4065799190"
            className="block text-center bg-sage-600 text-white font-medium text-sm px-5 py-2.5 rounded-lg mt-3"
          >
            (406) 579-9190
          </a>
        </div>
      </div>
    </nav>
  )
}
