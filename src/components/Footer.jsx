export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-400 py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-sage-700 rounded-lg flex items-center justify-center font-serif font-bold text-sm text-sage-50">
                NC
              </div>
              <div>
                <span className="block text-sm font-semibold text-white">Nancy Clark</span>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-stone-500">
                  Real Estate
                </span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-stone-500 max-w-xs">
              #1 Real Estate Agent in the Manhattan, Amsterdam & Churchill area.
              Helping you find your Montana gem.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {['About', 'Services', 'Areas', 'Listings', 'Testimonials', 'Contact'].map((l) => (
                <li key={l}>
                  <a
                    href={`#${l.toLowerCase()}`}
                    className="text-sm hover:text-sage-400 transition-colors"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Areas */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4">Service Areas</h4>
            <ul className="space-y-2.5">
              {['Manhattan', 'Bozeman', 'Belgrade', 'Big Sky', 'Three Forks', 'Gallatin Gateway'].map((a) => (
                <li key={a}>
                  <span className="text-sm">{a}, MT</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4">Contact</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="tel:4065799190" className="hover:text-sage-400 transition-colors">
                  (406) 579-9190
                </a>
              </li>
              <li>
                <a href="tel:4062846546" className="hover:text-sage-400 transition-colors">
                  (406) 284-6546 (Office)
                </a>
              </li>
              <li>102 W Main St, Ste A</li>
              <li>Manhattan, MT 59741</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-stone-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-stone-600">
            &copy; {new Date().getFullYear()} Nancy Clark — AmeriMont Real Estate. All rights reserved.
          </p>
          <p className="text-xs text-stone-600">
            Brokered by AmeriMont Real Estate, Manhattan, MT
          </p>
        </div>
      </div>
    </footer>
  )
}
