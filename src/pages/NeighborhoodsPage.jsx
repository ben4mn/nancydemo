import PageHero from '../components/layout/PageHero'
import NeighborhoodCard from '../components/ui/NeighborhoodCard'
import { neighborhoods } from '../data/neighborhoods'

export default function NeighborhoodsPage() {
  return (
    <>
      <PageHero
        title="Montana Neighborhoods"
        subtitle="Explore the communities we serve"
        image="https://images.unsplash.com/photo-1472396961693-142e6e269027?w=1600&q=80"
      />

      <section className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        {/* Card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {neighborhoods.map((neighborhood) => (
            <NeighborhoodCard
              key={neighborhood.id}
              neighborhood={neighborhood}
            />
          ))}
        </div>

        {/* Detailed descriptions */}
        <div className="space-y-16">
          {neighborhoods.map((neighborhood) => (
            <div
              key={neighborhood.id}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
            >
              <div
                className={`${
                  neighborhood.id % 2 === 0 ? 'md:order-2' : ''
                }`}
              >
                <img
                  src={neighborhood.image}
                  alt={neighborhood.name}
                  loading="lazy"
                  className="w-full aspect-[16/10] object-cover"
                />
              </div>
              <div>
                <p className="text-teal-500 text-sm uppercase tracking-[0.15em] font-semibold mb-2">
                  {neighborhood.tagline}
                </p>
                <h3 className="font-serif text-3xl uppercase tracking-wider text-navy-700 mb-4">
                  {neighborhood.name}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {neighborhood.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
