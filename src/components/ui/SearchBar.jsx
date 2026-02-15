import { useState } from 'react'

export default function SearchBar() {
  const [type, setType] = useState('')
  const [location, setLocation] = useState('')
  const [price, setPrice] = useState('')

  return (
    <div className="bg-white rounded-lg shadow-lg p-4 md:p-6 max-w-5xl mx-auto">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="flex flex-col md:flex-row gap-4 items-stretch md:items-end"
      >
        {/* Property Type */}
        <div className="flex-1">
          <label className="block text-xs uppercase tracking-[0.15em] font-semibold text-gray-500 mb-2">
            Property Type
          </label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full border border-gray-200 px-4 py-3 text-sm text-gray-800 bg-white focus:outline-none focus:border-teal-500 transition-colors"
          >
            <option value="">All Types</option>
            <option value="residential">Residential</option>
            <option value="land">Land</option>
            <option value="ranch">Ranch</option>
            <option value="commercial">Commercial</option>
          </select>
        </div>

        {/* Location */}
        <div className="flex-1">
          <label className="block text-xs uppercase tracking-[0.15em] font-semibold text-gray-500 mb-2">
            Location
          </label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="City or Neighborhood"
            className="w-full border border-gray-200 px-4 py-3 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-teal-500 transition-colors"
          />
        </div>

        {/* Price Range */}
        <div className="flex-1">
          <label className="block text-xs uppercase tracking-[0.15em] font-semibold text-gray-500 mb-2">
            Price Range
          </label>
          <select
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full border border-gray-200 px-4 py-3 text-sm text-gray-800 bg-white focus:outline-none focus:border-teal-500 transition-colors"
          >
            <option value="">Any Price</option>
            <option value="0-500000">Under $500K</option>
            <option value="500000-1000000">$500K - $1M</option>
            <option value="1000000-2000000">$1M - $2M</option>
            <option value="2000000+">$2M+</option>
          </select>
        </div>

        {/* Search Button */}
        <button
          type="submit"
          className="bg-navy-700 text-white uppercase tracking-[0.15em] text-sm font-semibold px-8 py-3 hover:bg-navy-800 transition-colors flex items-center justify-center gap-2"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
            />
          </svg>
          Search
        </button>
      </form>
    </div>
  )
}
