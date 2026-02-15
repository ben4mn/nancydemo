import { useState } from 'react'
import PageHero from '../components/layout/PageHero'
import Button from '../components/ui/Button'

const inputClass =
  'w-full border border-gray-200 px-4 py-3 text-sm text-gray-800 bg-white placeholder:text-gray-400 focus:outline-none focus:border-teal-500 transition-colors'
const labelClass =
  'block text-xs uppercase tracking-[0.15em] font-semibold text-gray-500 mb-2'

export default function HomeValuationPage() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <PageHero
        title="Home Valuation"
        subtitle="Discover what your property is worth"
        image="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80"
      />

      <section className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Valuation form */}
          <div className="lg:col-span-2">
            {submitted ? (
              <div className="text-center py-16">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-500 rounded-full mb-4">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.5 12.75l6 6 9-13.5"
                    />
                  </svg>
                </div>
                <h3 className="font-serif text-2xl uppercase tracking-wider text-navy-700 mb-3">
                  Request Received
                </h3>
                <p className="text-gray-500 max-w-md mx-auto">
                  Thank you! We've received your valuation request and will
                  prepare a complimentary market analysis for your property.
                  Expect to hear from us within 24 hours.
                </p>
              </div>
            ) : (
              <>
                <h2 className="font-serif text-2xl uppercase tracking-wider text-navy-700 mb-2">
                  Request a Free Home Valuation
                </h2>
                <p className="text-gray-500 mb-8">
                  Tell us about your property and we'll provide a
                  complimentary comparative market analysis based on recent
                  sales in your area.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Property details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="sm:col-span-2">
                      <label htmlFor="val-address" className={labelClass}>
                        Property Address
                      </label>
                      <input
                        id="val-address"
                        type="text"
                        required
                        placeholder="Street address"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="val-city" className={labelClass}>
                        City
                      </label>
                      <input
                        id="val-city"
                        type="text"
                        required
                        placeholder="e.g. Manhattan, Bozeman"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="val-beds" className={labelClass}>
                        Bedrooms
                      </label>
                      <select id="val-beds" className={inputClass} required>
                        <option value="" disabled selected>
                          Select
                        </option>
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>
                        <option value="6">6+</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="val-baths" className={labelClass}>
                        Bathrooms
                      </label>
                      <select id="val-baths" className={inputClass} required>
                        <option value="" disabled selected>
                          Select
                        </option>
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5+</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="val-sqft" className={labelClass}>
                        Approximate Sq Ft
                      </label>
                      <input
                        id="val-sqft"
                        type="number"
                        placeholder="e.g. 2400"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {/* Additional info */}
                  <div>
                    <label htmlFor="val-info" className={labelClass}>
                      Additional Information
                    </label>
                    <textarea
                      id="val-info"
                      rows={4}
                      placeholder="Recent upgrades, unique features, timeline for selling, etc."
                      className={`${inputClass} resize-vertical`}
                    />
                  </div>

                  {/* Contact info */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div>
                      <label htmlFor="val-name" className={labelClass}>
                        Your Name
                      </label>
                      <input
                        id="val-name"
                        type="text"
                        required
                        placeholder="Full name"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="val-email" className={labelClass}>
                        Email
                      </label>
                      <input
                        id="val-email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="val-phone" className={labelClass}>
                        Phone
                      </label>
                      <input
                        id="val-phone"
                        type="tel"
                        placeholder="(406) 555-0100"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <Button type="submit" variant="primary">
                    Request Valuation
                  </Button>
                </form>
              </>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="bg-cream-100 p-8">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80"
                alt="Nancy Clark"
                className="w-full aspect-square object-cover mb-6"
              />
              <h3 className="font-serif text-xl uppercase tracking-wider text-navy-700 mb-3">
                Nancy Clark
              </h3>
              <blockquote className="text-gray-600 italic text-sm leading-relaxed border-l-2 border-teal-500 pl-4 mb-6">
                "Accurate pricing is the single most important factor in a
                successful sale. My complimentary market analysis draws on
                current data and 15 years of experience in the Gallatin
                Valley to give you a clear, honest picture of your
                property's value."
              </blockquote>
              <div className="space-y-3 text-sm">
                <a
                  href="tel:4065799190"
                  className="flex items-center gap-3 text-gray-600 hover:text-teal-500 transition-colors"
                >
                  <svg
                    className="w-4 h-4 shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                    />
                  </svg>
                  (406) 579-9190
                </a>
                <a
                  href="mailto:nancy@nancyclarkrealestate.com"
                  className="flex items-center gap-3 text-gray-600 hover:text-teal-500 transition-colors"
                >
                  <svg
                    className="w-4 h-4 shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                    />
                  </svg>
                  nancy@nancyclarkrealestate.com
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
