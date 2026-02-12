import { useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const contactInfo = [
  {
    label: 'Phone (Direct)',
    value: '(406) 579-9190',
    href: 'tel:4065799190',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
  },
  {
    label: 'Office',
    value: '(406) 284-6546',
    href: 'tel:4062846546',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    label: 'Address',
    value: '102 W Main St, Ste A, Manhattan, MT 59741',
    href: 'https://maps.google.com/?q=102+W+Main+St+Manhattan+MT+59741',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    label: 'Hours',
    value: 'Mon–Fri: 8:00 AM – 5:00 PM',
    href: null,
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
]

export default function Contact() {
  const [ref, isVisible] = useScrollReveal()
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          ref={ref}
          className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-sage-600 text-xs font-semibold uppercase tracking-[0.2em]">
              Get Started
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-stone-800 mt-4 mb-4">
              Let&apos;s Find Your Gem
            </h2>
            <p className="text-stone-500 leading-relaxed">
              Whether you&apos;re buying your first home, selling a family
              property, or searching for the perfect piece of Montana land —
              I&apos;m here to help.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Contact form */}
            <div className="lg:col-span-3">
              {submitted ? (
                <div className="bg-sage-50 rounded-2xl p-12 text-center">
                  <div className="w-16 h-16 bg-sage-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-8 h-8 text-sage-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-stone-800 mb-3">
                    Message Sent!
                  </h3>
                  <p className="text-stone-500">
                    Thank you for reaching out. I&apos;ll get back to you within
                    24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">
                        First Name
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:border-sage-400 focus:ring-2 focus:ring-sage-400/20 outline-none transition-all text-sm"
                        placeholder="John"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">
                        Last Name
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:border-sage-400 focus:ring-2 focus:ring-sage-400/20 outline-none transition-all text-sm"
                        placeholder="Smith"
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:border-sage-400 focus:ring-2 focus:ring-sage-400/20 outline-none transition-all text-sm"
                        placeholder="john@email.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:border-sage-400 focus:ring-2 focus:ring-sage-400/20 outline-none transition-all text-sm"
                        placeholder="(406) 555-0000"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">
                      I&apos;m Interested In
                    </label>
                    <select className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:border-sage-400 focus:ring-2 focus:ring-sage-400/20 outline-none transition-all text-sm text-stone-600">
                      <option>Buying a Home</option>
                      <option>Selling a Property</option>
                      <option>Land / Acreage</option>
                      <option>Ranch Property</option>
                      <option>Commercial Real Estate</option>
                      <option>Property Management</option>
                      <option>General Inquiry</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:border-sage-400 focus:ring-2 focus:ring-sage-400/20 outline-none transition-all text-sm resize-none"
                      placeholder="Tell me about what you're looking for..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-sage-600 hover:bg-sage-700 text-white font-medium py-3.5 rounded-lg text-sm transition-all duration-300 hover:shadow-lg hover:shadow-sage-600/25"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Contact info sidebar */}
            <div className="lg:col-span-2 space-y-6">
              {contactInfo.map(({ label, value, href, icon }) => (
                <div key={label} className="flex gap-4">
                  <div className="w-11 h-11 bg-sage-50 rounded-lg flex items-center justify-center text-sage-600 shrink-0">
                    {icon}
                  </div>
                  <div>
                    <div className="text-xs text-stone-400 uppercase tracking-wider mb-1">
                      {label}
                    </div>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith('http') ? '_blank' : undefined}
                        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="text-sm font-medium text-stone-700 hover:text-sage-600 transition-colors"
                      >
                        {value}
                      </a>
                    ) : (
                      <span className="text-sm font-medium text-stone-700">{value}</span>
                    )}
                  </div>
                </div>
              ))}

              {/* Map placeholder */}
              <div className="mt-8 rounded-xl overflow-hidden aspect-[4/3] bg-sage-100 relative group">
                <img
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=600&q=80"
                  alt="Map area — Manhattan, Montana"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-sage-800/40 flex items-center justify-center">
                  <a
                    href="https://maps.google.com/?q=102+W+Main+St+Manhattan+MT+59741"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white hover:bg-sage-50 text-stone-800 font-medium text-sm px-6 py-2.5 rounded-lg transition-colors shadow-lg"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>

              <div className="bg-sage-50 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <img
                    src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=80&q=80"
                    alt="AmeriMont Real Estate"
                    className="w-10 h-10 rounded-lg object-cover"
                  />
                  <div>
                    <div className="text-sm font-semibold text-stone-800">AmeriMont Real Estate</div>
                    <div className="text-xs text-stone-400">Family-Owned Since 1968</div>
                  </div>
                </div>
                <p className="text-xs text-stone-500 leading-relaxed">
                  Serving southwest Montana with trusted expertise in
                  residential, commercial, and land real estate.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
