import { useState } from 'react'
import PageHero from '../components/layout/PageHero'
import Button from '../components/ui/Button'

const inputClass =
  'w-full border border-gray-200 px-4 py-3 text-sm text-gray-800 bg-white placeholder:text-gray-400 focus:outline-none focus:border-teal-500 transition-colors'
const labelClass =
  'block text-xs uppercase tracking-[0.15em] font-semibold text-gray-500 mb-2'

export default function HomeSearchPage() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <PageHero
        title="Home Search"
        subtitle="Find your perfect Montana property"
        image="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80"
      />

      <section className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Search form */}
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
                  Search Created
                </h3>
                <p className="text-gray-500 max-w-md mx-auto">
                  Thank you! A personalized property search has been created.
                  We'll send matching listings to your email.
                </p>
              </div>
            ) : (
              <>
                <h2 className="font-serif text-2xl uppercase tracking-wider text-navy-700 mb-2">
                  Tell Us What You're Looking For
                </h2>
                <p className="text-gray-500 mb-8">
                  Fill out the form below and we'll set up a custom search
                  that sends new listings straight to your inbox.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Location */}
                    <div className="sm:col-span-2">
                      <label htmlFor="search-location" className={labelClass}>
                        Preferred Location
                      </label>
                      <input
                        id="search-location"
                        type="text"
                        required
                        placeholder="e.g. Bozeman, Big Sky, Gallatin Valley"
                        className={inputClass}
                      />
                    </div>

                    {/* Property Type */}
                    <div>
                      <label htmlFor="search-type" className={labelClass}>
                        Property Type
                      </label>
                      <select id="search-type" className={inputClass} required>
                        <option value="" disabled selected>
                          Select type
                        </option>
                        <option value="residential">Residential</option>
                        <option value="land">Land</option>
                        <option value="ranch">Ranch</option>
                        <option value="commercial">Commercial</option>
                      </select>
                    </div>

                    {/* Min Price */}
                    <div>
                      <label htmlFor="search-min-price" className={labelClass}>
                        Min Price
                      </label>
                      <select id="search-min-price" className={inputClass}>
                        <option value="">No Minimum</option>
                        <option value="200000">$200,000</option>
                        <option value="400000">$400,000</option>
                        <option value="600000">$600,000</option>
                        <option value="800000">$800,000</option>
                        <option value="1000000">$1,000,000</option>
                        <option value="2000000">$2,000,000</option>
                      </select>
                    </div>

                    {/* Max Price */}
                    <div>
                      <label htmlFor="search-max-price" className={labelClass}>
                        Max Price
                      </label>
                      <select id="search-max-price" className={inputClass}>
                        <option value="">No Maximum</option>
                        <option value="400000">$400,000</option>
                        <option value="600000">$600,000</option>
                        <option value="800000">$800,000</option>
                        <option value="1000000">$1,000,000</option>
                        <option value="2000000">$2,000,000</option>
                        <option value="5000000">$5,000,000</option>
                      </select>
                    </div>

                    {/* Bedrooms */}
                    <div>
                      <label htmlFor="search-beds" className={labelClass}>
                        Bedrooms
                      </label>
                      <select id="search-beds" className={inputClass}>
                        <option value="">Any</option>
                        <option value="1">1+</option>
                        <option value="2">2+</option>
                        <option value="3">3+</option>
                        <option value="4">4+</option>
                        <option value="5">5+</option>
                      </select>
                    </div>

                    {/* Square Feet */}
                    <div>
                      <label htmlFor="search-sqft" className={labelClass}>
                        Square Feet
                      </label>
                      <select id="search-sqft" className={inputClass}>
                        <option value="">Any</option>
                        <option value="1000">1,000+ sqft</option>
                        <option value="1500">1,500+ sqft</option>
                        <option value="2000">2,000+ sqft</option>
                        <option value="3000">3,000+ sqft</option>
                        <option value="4000">4,000+ sqft</option>
                      </select>
                    </div>
                  </div>

                  {/* Name & email for results */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="search-name" className={labelClass}>
                        Your Name
                      </label>
                      <input
                        id="search-name"
                        type="text"
                        required
                        placeholder="Full name"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="search-email" className={labelClass}>
                        Email Address
                      </label>
                      <input
                        id="search-email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <Button type="submit" variant="primary">
                    Create My Search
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
              <h3 className="font-serif text-xl uppercase tracking-wider text-navy-700 mb-1">
                Nancy Clark
              </h3>
              <p className="text-teal-500 text-sm font-semibold uppercase tracking-[0.15em] mb-4">
                Lead Agent / Broker
              </p>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                Let me help you find your perfect Montana property. With over
                15 years of experience in the Gallatin Valley, I know every
                neighborhood and can match you with exactly what you're
                looking for.
              </p>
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
