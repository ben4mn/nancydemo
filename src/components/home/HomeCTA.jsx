import Button from '../../components/ui/Button'

export default function HomeCTA() {
  return (
    <section className="relative py-24 md:py-32">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1472396961693-142e6e269027?w=1920&q=80"
          alt="Montana landscape at sunset"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <h2 className="font-serif text-4xl md:text-5xl uppercase tracking-wider text-white mb-6">
          Work With Nancy
        </h2>
        <p className="text-white/80 text-lg max-w-xl mx-auto mb-10">
          Whether you are buying your first home, selling a family ranch, or searching for the
          perfect piece of Montana land, Nancy is here to help every step of the way.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button variant="accent" to="/contact">
            Get In Touch
          </Button>
          <Button
            variant="secondary"
            to="/properties"
            className="border-white text-white hover:bg-white hover:text-navy-900"
          >
            View Properties
          </Button>
        </div>
      </div>
    </section>
  )
}
