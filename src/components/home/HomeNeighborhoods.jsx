import SectionHeading from '../../components/ui/SectionHeading'
import NeighborhoodCard from '../../components/ui/NeighborhoodCard'
import Carousel from '../../components/ui/Carousel'
import Button from '../../components/ui/Button'
import { neighborhoods } from '../../data/neighborhoods'
import { useScrollReveal } from '../../hooks/useScrollReveal'

export default function HomeNeighborhoods() {
  const [ref, isVisible] = useScrollReveal()

  return (
    <section className="py-20">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto px-6 reveal ${isVisible ? 'visible' : ''}`}
      >
        <SectionHeading
          subtitle="Explore"
          title="Montana Neighborhoods"
        />

        <div className="mt-12">
          <Carousel showArrows showDots>
            {neighborhoods.map((neighborhood) => (
              <div key={neighborhood.id} className="w-[260px] md:w-[280px]">
                <NeighborhoodCard neighborhood={neighborhood} />
              </div>
            ))}
          </Carousel>
        </div>

        <div className="text-center mt-10">
          <Button to="/neighborhoods">View All Neighborhoods</Button>
        </div>
      </div>
    </section>
  )
}
