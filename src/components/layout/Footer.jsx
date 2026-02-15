import { Link } from 'react-router-dom'

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'Properties', to: '/properties' },
  { label: 'Sold Listings', to: '/sold' },
  { label: 'Neighborhoods', to: '/neighborhoods' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
]

const serviceLinks = [
  { label: 'Buy With Us', to: '/buyers-guide' },
  { label: 'Sell With Us', to: '/sellers-guide' },
  { label: 'Home Search', to: '/home-search' },
  { label: 'Home Valuation', to: '/home-valuation' },
  { label: "Buyer's Guide", to: '/buyers-guide' },
  { label: "Seller's Guide", to: '/sellers-guide' },
]

function ColumnHeading({ children }) {
  return (
    <h3 className="text-sm font-sans uppercase tracking-[0.15em] font-semibold text-teal-500 mb-4">
      {children}
    </h3>
  )
}

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top row - 4 columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Column 1 - Brand */}
          <div>
            <h2 className="font-serif text-2xl uppercase tracking-wider mb-1">
              Nancy Clark
            </h2>
            <p className="text-sm uppercase tracking-[0.15em] text-gray-400 mb-4">
              Real Estate
            </p>
            <p className="text-gray-400 text-sm leading-relaxed mb-3">
              Your trusted guide to Montana real estate.
            </p>
            <p className="text-gray-500 text-xs leading-relaxed">
              Affiliated with AmeriMont Real Estate
            </p>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <ColumnHeading>Quick Links</ColumnHeading>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.to + link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Services */}
          <div>
            <ColumnHeading>Services</ColumnHeading>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.to + link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - Contact */}
          <div>
            <ColumnHeading>Contact</ColumnHeading>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <svg
                  className="w-4 h-4 mt-0.5 shrink-0 text-gray-500"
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
                <span>
                  <a
                    href="tel:4065799190"
                    className="hover:text-white transition-colors"
                  >
                    (406) 579-9190
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-2">
                <svg
                  className="w-4 h-4 mt-0.5 shrink-0 text-gray-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 21h19.5M3.75 3v18m16.5-18v18M5.25 3h13.5M5.25 21h13.5M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21"
                  />
                </svg>
                <span>
                  <a
                    href="tel:4062846546"
                    className="hover:text-white transition-colors"
                  >
                    (406) 284-6546
                  </a>
                  <span className="text-gray-500 text-xs ml-1">Office</span>
                </span>
              </li>
              <li className="flex items-start gap-2">
                <svg
                  className="w-4 h-4 mt-0.5 shrink-0 text-gray-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                  />
                </svg>
                <span>
                  102 W Main St, Ste A
                  <br />
                  Manhattan, MT 59741
                </span>
              </li>
              <li className="flex items-start gap-2">
                <svg
                  className="w-4 h-4 mt-0.5 shrink-0 text-gray-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>Mon - Fri 8:00 AM - 5:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
            <p>&copy; 2026 Nancy Clark Real Estate. All rights reserved.</p>
            <p>
              <span className="hover:text-gray-400 transition-colors cursor-default">
                Privacy Policy
              </span>
              <span className="mx-2">|</span>
              <span className="hover:text-gray-400 transition-colors cursor-default">
                Terms of Service
              </span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
