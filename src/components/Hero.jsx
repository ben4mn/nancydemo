import { useState, useEffect } from 'react'

const stats = [
  { value: '#1', label: 'Agent in Manhattan Area' },
  { value: '27+', label: 'Active Listings' },
  { value: '55+', label: 'Years of Legacy (AmeriMont)' },
]

export default function Hero() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setLoaded(true)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=2400&q=80"
          alt="Montana mountain landscape"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-900/80 via-stone-900/50 to-stone-900/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-transparent to-stone-900/20" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-28 pb-20 w-full">
        <div className="max-w-2xl">
          <div
            className={`transition-all duration-1000 delay-200 ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <span className="inline-block text-sage-300 text-xs font-semibold uppercase tracking-[0.25em] mb-6 border border-sage-400/30 px-4 py-1.5 rounded-full">
              Southwest Montana Real Estate
            </span>
          </div>

          <h1
            className={`font-serif text-5xl sm:text-6xl lg:text-7xl text-white font-semibold leading-[1.1] mb-6 transition-all duration-1000 delay-400 ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Find Your
            <br />
            <span className="text-sage-300">Montana Gem</span>
          </h1>

          <p
            className={`text-white/80 text-lg sm:text-xl leading-relaxed max-w-xl mb-10 transition-all duration-1000 delay-600 ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Nancy Clark — native Montanan, University of Montana alum, and the
            #1 real estate agent in the Manhattan, Amsterdam & Churchill area.
            Let me help you discover your perfect place in the Gallatin Valley.
          </p>

          <div
            className={`flex flex-wrap gap-4 mb-16 transition-all duration-1000 delay-700 ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <a
              href="#contact"
              className="bg-sage-600 hover:bg-sage-700 text-white font-medium px-8 py-3.5 rounded-lg text-sm transition-all duration-300 hover:shadow-lg hover:shadow-sage-600/25"
            >
              Get in Touch
            </a>
            <a
              href="#listings"
              className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-medium px-8 py-3.5 rounded-lg text-sm border border-white/20 transition-all duration-300"
            >
              View Listings
            </a>
          </div>

          {/* Stats strip */}
          <div
            className={`flex flex-wrap gap-10 transition-all duration-1000 delay-[900ms] ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {stats.map(({ value, label }) => (
              <div key={label}>
                <div className="text-2xl sm:text-3xl font-serif font-bold text-white">
                  {value}
                </div>
                <div className="text-white/60 text-xs uppercase tracking-wider mt-1">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-white/50 text-[10px] uppercase tracking-widest">Scroll</span>
        <svg className="w-5 h-5 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}
