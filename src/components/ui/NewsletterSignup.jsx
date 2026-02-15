import { useState } from 'react'
import SectionHeading from './SectionHeading'

export default function NewsletterSignup() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
    setEmail('')
  }

  return (
    <section className="bg-navy-700 py-16 md:py-20">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <SectionHeading
          subtitle="Newsletter"
          title="Stay Updated"
          description="Get the latest listings, market insights, and Montana real estate news delivered to your inbox."
          light
        />

        {submitted ? (
          <div className="mt-8">
            <div className="inline-flex items-center gap-2 text-white">
              <svg className="w-5 h-5 text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
              <span className="text-lg font-semibold">You're subscribed!</span>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-8 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 border-0"
              aria-label="Email address"
            />
            <button
              type="submit"
              className="bg-rose-300 text-navy-900 uppercase tracking-[0.15em] text-sm font-semibold px-8 py-3 hover:bg-rose-400 transition-colors whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
