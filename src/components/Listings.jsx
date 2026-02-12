import { useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const filters = ['All', 'Residential', 'Land', 'Ranch', 'Commercial']

const listings = [
  {
    title: 'Mountain View Estate',
    location: 'Manhattan, MT',
    price: '$875,000',
    beds: 4,
    baths: 3,
    sqft: '3,200',
    acres: '5.2',
    type: 'Residential',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=600&q=80',
    featured: true,
  },
  {
    title: 'Gallatin Valley Ranch',
    location: 'Amsterdam, MT',
    price: '$1,450,000',
    beds: null,
    baths: null,
    sqft: null,
    acres: '160',
    type: 'Ranch',
    image: 'https://images.unsplash.com/photo-1500076656116-558758c991c1?auto=format&fit=crop&w=600&q=80',
    featured: true,
  },
  {
    title: 'Bridger Mountain Parcel',
    location: 'Churchill, MT',
    price: '$349,000',
    beds: null,
    baths: null,
    sqft: null,
    acres: '20',
    type: 'Land',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80',
    featured: false,
  },
  {
    title: 'Historic Main Street Space',
    location: 'Manhattan, MT',
    price: '$425,000',
    beds: null,
    baths: null,
    sqft: '2,800',
    acres: null,
    type: 'Commercial',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80',
    featured: false,
  },
  {
    title: 'Craftsman Family Home',
    location: 'Belgrade, MT',
    price: '$595,000',
    beds: 3,
    baths: 2,
    sqft: '2,100',
    acres: '0.5',
    type: 'Residential',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80',
    featured: false,
  },
  {
    title: 'Riverside Acreage',
    location: 'Three Forks, MT',
    price: '$725,000',
    beds: null,
    baths: null,
    sqft: null,
    acres: '40',
    type: 'Land',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=600&q=80',
    featured: false,
  },
]

export default function Listings() {
  const [ref, isVisible] = useScrollReveal()
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? listings : listings.filter((l) => l.type === active)

  return (
    <section id="listings" className="py-24 lg:py-32 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          ref={ref}
          className={`text-center max-w-2xl mx-auto mb-12 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <span className="text-sage-600 text-xs font-semibold uppercase tracking-[0.2em]">
            Featured Properties
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-stone-800 mt-4 mb-4">
            Current Listings
          </h2>
          <p className="text-stone-500 leading-relaxed">
            A selection of properties currently available. Contact me for the
            full list of 27+ active listings across Montana.
          </p>
        </div>

        {/* Filter pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                active === f
                  ? 'bg-sage-600 text-white shadow-md'
                  : 'bg-white text-stone-500 hover:text-sage-700 border border-stone-200 hover:border-sage-300'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Listing cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(({ title, location, price, beds, baths, sqft, acres, type, image, featured }, i) => (
            <div
              key={title}
              className={`group bg-white rounded-xl overflow-hidden border border-stone-100 hover:shadow-xl transition-all duration-500 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: isVisible ? `${i * 80}ms` : '0ms' }}
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={image}
                  alt={title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="bg-sage-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {type}
                  </span>
                  {featured && (
                    <span className="bg-amber-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                      Featured
                    </span>
                  )}
                </div>
                <div className="absolute bottom-4 right-4">
                  <span className="bg-white/95 backdrop-blur-sm text-stone-800 text-lg font-bold px-4 py-1.5 rounded-lg font-serif">
                    {price}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-serif text-lg font-semibold text-stone-800 mb-1">
                  {title}
                </h3>
                <p className="text-stone-400 text-sm mb-4 flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {location}
                </p>
                <div className="flex flex-wrap gap-4 text-xs text-stone-500">
                  {beds && (
                    <span className="flex items-center gap-1">
                      <span className="font-semibold text-stone-700">{beds}</span> Beds
                    </span>
                  )}
                  {baths && (
                    <span className="flex items-center gap-1">
                      <span className="font-semibold text-stone-700">{baths}</span> Baths
                    </span>
                  )}
                  {sqft && (
                    <span className="flex items-center gap-1">
                      <span className="font-semibold text-stone-700">{sqft}</span> Sq Ft
                    </span>
                  )}
                  {acres && (
                    <span className="flex items-center gap-1">
                      <span className="font-semibold text-stone-700">{acres}</span> Acres
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-sage-600 hover:bg-sage-700 text-white font-medium px-8 py-3.5 rounded-lg text-sm transition-all duration-300 hover:shadow-lg hover:shadow-sage-600/25"
          >
            View All Listings
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
