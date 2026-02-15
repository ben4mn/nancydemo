import SearchBar from '../../components/ui/SearchBar'

export default function HomeHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80"
          alt="Montana mountain landscape"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 text-center">
        <p className="font-serif text-lg uppercase tracking-[0.2em] text-white/80 mb-2">
          Nancy Clark
        </p>
        <p className="font-serif text-sm uppercase tracking-[0.3em] text-white/60 mb-8">
          Real Estate
        </p>

        <h1 className="font-serif text-5xl md:text-7xl uppercase tracking-wider text-white mb-6">
          Find Your Montana Gem
        </h1>

        <p className="text-white/80 text-lg max-w-2xl mx-auto mb-10">
          Your trusted guide to luxury homes, land &amp; ranches in the Gallatin Valley
        </p>

        <SearchBar />
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span className="text-white/50 text-xs uppercase tracking-[0.15em]">Scroll</span>
        <svg
          className="w-5 h-5 text-white/50 animate-bounce"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </div>
    </section>
  )
}
