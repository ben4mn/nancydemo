import PageHero from '../components/layout/PageHero'
import TestimonialCard from '../components/ui/TestimonialCard'
import { testimonials } from '../data/testimonials'

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        title="Client Testimonials"
        subtitle="Hear from the people we've helped"
        image="https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1600&q=80"
      />

      <section className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
            />
          ))}
        </div>
      </section>
    </>
  )
}
