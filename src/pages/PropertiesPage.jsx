import { useState } from 'react'
import PageHero from '../components/layout/PageHero'
import PropertyCard from '../components/ui/PropertyCard'
import { listings } from '../data/listings'

const FILTERS = ['All', 'Residential', 'Land', 'Ranch', 'Commercial']

export default function PropertiesPage() {
  const [activeFilter, setActiveFilter] = useState('All')

  const activeListings = listings.filter((l) => l.status === 'active')

  const filtered =
    activeFilter === 'All'
      ? activeListings
      : activeListings.filter(
          (l) => l.type === activeFilter.toLowerCase()
        )

  return (
    <>
      <PageHero
        title="Our Properties"
        subtitle="Explore available homes, land & ranches"
        image="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=80"
      />

      <section className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        {/* Filter bar */}
        <div className="flex flex-wrap gap-3 mb-12 justify-center">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`uppercase tracking-[0.15em] text-sm font-semibold px-6 py-2.5 transition-colors ${
                activeFilter === filter
                  ? 'bg-navy-700 text-white'
                  : 'bg-cream-100 text-navy-700 hover:bg-cream-200'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Properties grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 py-12">
            No properties found for this category. Please check back soon.
          </p>
        )}
      </section>
    </>
  )
}
