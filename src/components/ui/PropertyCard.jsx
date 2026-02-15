import { Link } from 'react-router-dom'

function formatPrice(price) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price)
}

export default function PropertyCard({ property }) {
  const { id, title, city, price, beds, baths, sqft, acres, type, status, image, featured } =
    property

  const isSold = status === 'sold'

  return (
    <Link
      to={`/properties/${id}`}
      className="group block bg-white hover:shadow-lg transition-all duration-300"
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Badge */}
        {featured && !isSold && (
          <span className="absolute top-4 left-4 bg-teal-500 text-white text-xs uppercase tracking-[0.15em] font-semibold px-3 py-1">
            Featured
          </span>
        )}
        {isSold && (
          <span className="absolute top-4 left-4 bg-rose-300 text-navy-900 text-xs uppercase tracking-[0.15em] font-semibold px-3 py-1">
            Sold
          </span>
        )}

        {/* Type badge */}
        <span className="absolute bottom-4 left-4 bg-white/90 text-navy-700 text-xs uppercase tracking-[0.15em] font-semibold px-3 py-1">
          {type}
        </span>
      </div>

      {/* Content */}
      <div className="p-5">
        <p className="text-xl font-semibold text-navy-700 mb-1">
          {formatPrice(price)}
        </p>
        <h3 className="text-gray-800 font-medium mb-1">{title}</h3>
        <p className="text-gray-500 text-sm mb-3">{city}, MT</p>

        {/* Details row */}
        <div className="flex items-center gap-4 text-sm text-gray-500">
          {beds != null && (
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955a1.126 1.126 0 011.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
              </svg>
              {beds} {beds === 1 ? 'Bed' : 'Beds'}
            </span>
          )}
          {baths != null && (
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {baths} {baths === 1 ? 'Bath' : 'Baths'}
            </span>
          )}
          {sqft != null && (
            <span>{sqft.toLocaleString()} sqft</span>
          )}
          {acres != null && (
            <span>{acres} {acres === 1 ? 'acre' : 'acres'}</span>
          )}
        </div>
      </div>
    </Link>
  )
}
