import SectionHeading from '../../components/ui/SectionHeading'
import TestimonialCard from '../../components/ui/TestimonialCard'
import Carousel from '../../components/ui/Carousel'
import Button from '../../components/ui/Button'
import { testimonials } from '../../data/testimonials'
import { useScrollReveal } from '../../hooks/useScrollReveal'

export default function HomeTestimonials() {
  const [ref, isVisible] = useScrollReveal()

  return (
    <section className="bg-navy-900 py-20">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto px-6 reveal ${isVisible ? 'visible' : ''}`}
      >
        <SectionHeading
          subtitle="Testimonials"
          title="What Our Clients Say"
          light
        />

        <div className="mt-12">
          <Carousel showArrows showDots>
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="w-[350px] md:w-[400px]">
                <TestimonialCard testimonial={testimonial} />
              </div>
            ))}
          </Carousel>
        </div>

        <div className="text-center mt-10">
          <Button variant="accent" to="/testimonials">
            Read More Reviews
          </Button>
        </div>
      </div>
    </section>
  )
}
