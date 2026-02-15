import SectionHeading from '../../components/ui/SectionHeading'
import PropertyCard from '../../components/ui/PropertyCard'
import Carousel from '../../components/ui/Carousel'
import Button from '../../components/ui/Button'
import { listings } from '../../data/listings'
import { useScrollReveal } from '../../hooks/useScrollReveal'

export default function HomeFeatured() {
  const [ref, isVisible] = useScrollReveal()
  const featured = listings.filter((listing) => listing.featured)

  return (
    <section className="py-20">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto px-6 reveal ${isVisible ? 'visible' : ''}`}
      >
        <SectionHeading
          subtitle="Properties"
          title="Featured Listings"
        />

        <div className="mt-12">
          <Carousel showArrows showDots>
            {featured.map((property) => (
              <div key={property.id} className="w-[300px] md:w-[340px]">
                <PropertyCard property={property} />
              </div>
            ))}
          </Carousel>
        </div>

        <div className="text-center mt-10">
          <Button to="/properties">View All Properties</Button>
        </div>
      </div>
    </section>
  )
}
