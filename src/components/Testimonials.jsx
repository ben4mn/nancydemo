import { useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const testimonials = [
  {
    quote:
      "Nancy's deep knowledge of the Gallatin Valley made all the difference. She found us our dream ranch property that we never would have discovered on our own. Her patience and expertise made the entire process seamless.",
    name: 'The Hendersons',
    detail: 'Ranch Buyers — Amsterdam, MT',
    initials: 'TH',
  },
  {
    quote:
      "As first-time home buyers, we were overwhelmed by the process. Nancy walked us through every step, negotiated an incredible deal, and truly cared about finding us the right home — not just any home.",
    name: 'Sarah & Mike T.',
    detail: 'First-Time Buyers — Manhattan, MT',
    initials: 'SM',
  },
  {
    quote:
      "We listed our family property with Nancy after interviewing several agents. Her marketing strategy and local connections resulted in a sale above asking price in under two weeks. Couldn't recommend her more highly.",
    name: 'Robert K.',
    detail: 'Seller — Churchill, MT',
    initials: 'RK',
  },
]

export default function Testimonials() {
  const [ref, isVisible] = useScrollReveal()
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((c) => (c + 1) % testimonials.length)
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)

  return (
    <section id="testimonials" className="py-24 lg:py-32 bg-sage-700 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="max-w-4xl mx-auto px-6 lg:px-8 relative">
        <div
          ref={ref}
          className={`text-center transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <span className="text-sage-200 text-xs font-semibold uppercase tracking-[0.2em]">
            Client Stories
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mt-4 mb-16">
            What Clients Say
          </h2>

          {/* Quote */}
          <div className="relative min-h-[220px]">
            {testimonials.map(({ quote, name, detail, initials }, i) => (
              <div
                key={i}
                className={`absolute inset-0 flex flex-col items-center transition-all duration-500 ${
                  i === current
                    ? 'opacity-100 translate-x-0'
                    : i < current
                    ? 'opacity-0 -translate-x-12'
                    : 'opacity-0 translate-x-12'
                }`}
              >
                <svg className="w-10 h-10 text-sage-400/50 mb-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="text-white/90 text-lg sm:text-xl leading-relaxed mb-8 max-w-2xl">
                  {quote}
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-sage-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                    {initials}
                  </div>
                  <div className="text-left">
                    <div className="text-white font-semibold text-sm">{name}</div>
                    <div className="text-sage-300 text-xs">{detail}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-12">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:bg-white/10 hover:text-white transition-all"
              aria-label="Previous testimonial"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === current ? 'bg-white w-6' : 'bg-white/30 hover:bg-white/50'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:bg-white/10 hover:text-white transition-all"
              aria-label="Next testimonial"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
