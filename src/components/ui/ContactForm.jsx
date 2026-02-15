import { useState, useRef } from 'react'
import Button from './Button'

const initialState = {
  name: '',
  email: '',
  phone: '',
  interest: '',
  message: '',
}

export default function ContactForm() {
  const [formData, setFormData] = useState(initialState)
  const [submitted, setSubmitted] = useState(false)
  const timerRef = useRef(null)

  function handleChange(e) {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)

    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      setSubmitted(false)
      setFormData(initialState)
    }, 3000)
  }

  if (submitted) {
    return (
      <div className="text-center py-12">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-500 rounded-full mb-4">
          <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        </div>
        <h3 className="font-serif text-2xl uppercase tracking-wider text-navy-700 mb-2">
          Thank You
        </h3>
        <p className="text-gray-500">We'll be in touch shortly.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Name */}
      <div>
        <label htmlFor="contact-name" className="block text-xs uppercase tracking-[0.15em] font-semibold text-gray-500 mb-2">
          Name
        </label>
        <input
          id="contact-name"
          type="text"
          name="name"
          required
          value={formData.name}
          onChange={handleChange}
          className="w-full border border-gray-200 px-4 py-3 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-teal-500 transition-colors"
          placeholder="Your full name"
        />
      </div>

      {/* Email */}
      <div>
        <label htmlFor="contact-email" className="block text-xs uppercase tracking-[0.15em] font-semibold text-gray-500 mb-2">
          Email
        </label>
        <input
          id="contact-email"
          type="email"
          name="email"
          required
          value={formData.email}
          onChange={handleChange}
          className="w-full border border-gray-200 px-4 py-3 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-teal-500 transition-colors"
          placeholder="you@example.com"
        />
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="contact-phone" className="block text-xs uppercase tracking-[0.15em] font-semibold text-gray-500 mb-2">
          Phone
        </label>
        <input
          id="contact-phone"
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className="w-full border border-gray-200 px-4 py-3 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-teal-500 transition-colors"
          placeholder="(406) 555-0100"
        />
      </div>

      {/* Interest */}
      <div>
        <label htmlFor="contact-interest" className="block text-xs uppercase tracking-[0.15em] font-semibold text-gray-500 mb-2">
          I'm Interested In
        </label>
        <select
          id="contact-interest"
          name="interest"
          required
          value={formData.interest}
          onChange={handleChange}
          className="w-full border border-gray-200 px-4 py-3 text-sm text-gray-800 bg-white focus:outline-none focus:border-teal-500 transition-colors"
        >
          <option value="" disabled>Select one</option>
          <option value="buying">Buying</option>
          <option value="selling">Selling</option>
          <option value="both">Both</option>
          <option value="general">General Inquiry</option>
        </select>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="contact-message" className="block text-xs uppercase tracking-[0.15em] font-semibold text-gray-500 mb-2">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={formData.message}
          onChange={handleChange}
          className="w-full border border-gray-200 px-4 py-3 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-teal-500 transition-colors resize-vertical"
          placeholder="Tell us about what you're looking for..."
        />
      </div>

      <Button type="submit" variant="primary">
        Send Message
      </Button>
    </form>
  )
}
