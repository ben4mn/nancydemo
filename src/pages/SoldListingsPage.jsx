import PageHero from '../components/layout/PageHero'
import PropertyCard from '../components/ui/PropertyCard'
import { listings } from '../data/listings'

export default function SoldListingsPage() {
  const soldListings = listings.filter((l) => l.status === 'sold')

  return (
    <>
      <PageHero
        title="Sold Properties"
        subtitle="Recently closed transactions"
        image="https://images.unsplash.com/photo-1560184897-ae75f418493e?w=1600&q=80"
      />

      <section className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        {soldListings.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {soldListings.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 py-12">
            No sold listings to display at this time.
          </p>
        )}
      </section>
    </>
  )
}
