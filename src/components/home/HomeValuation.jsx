import SectionHeading from '../../components/ui/SectionHeading'
import Button from '../../components/ui/Button'
import { useScrollReveal } from '../../hooks/useScrollReveal'

export default function HomeValuation() {
  const [ref, isVisible] = useScrollReveal()

  return (
    <section className="bg-cream-100 py-20">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto px-6 reveal ${isVisible ? 'visible' : ''}`}
      >
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <div>
            <SectionHeading
              subtitle="Home Valuation"
              title="What Is Your Home Worth?"
              align="left"
            />

            <div className="mt-6 space-y-4 text-gray-600 leading-relaxed">
              <p>
                Thinking about selling? The first step is understanding your property's current
                market value. Nancy provides complimentary, no-obligation home valuations backed
                by deep local expertise and current market data.
              </p>
              <p>
                Whether you own a downtown bungalow, a sprawling ranch, or vacant acreage, get a
                personalized assessment that accounts for the unique factors that drive Montana
                property values.
              </p>
            </div>

            <div className="mt-8">
              <Button variant="accent" to="/home-valuation">
                Get Your Free Valuation
              </Button>
            </div>
          </div>

          {/* Right: Image */}
          <div>
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80"
              alt="Beautiful Montana home exterior"
              className="w-full aspect-[4/3] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
