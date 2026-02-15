export default function TestimonialCard({ testimonial }) {
  const { name, role, quote, rating } = testimonial

  return (
    <div className="bg-cream-100 p-8 md:p-10 relative">
      {/* Decorative quote mark */}
      <span
        className="text-teal-500 font-serif text-6xl leading-none absolute top-4 left-6 select-none"
        aria-hidden="true"
      >
        &ldquo;
      </span>

      {/* Quote */}
      <blockquote className="pt-8 mb-6">
        <p className="italic text-gray-700 leading-relaxed">{quote}</p>
      </blockquote>

      {/* Star rating */}
      {rating != null && (
        <div className="flex items-center gap-1 mb-4" aria-label={`${rating} out of 5 stars`}>
          {Array.from({ length: 5 }, (_, i) => (
            <svg
              key={i}
              className={`w-4 h-4 ${i < rating ? 'text-teal-500' : 'text-gray-300'}`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
      )}

      {/* Attribution */}
      <div>
        <p className="font-semibold text-navy-700">{name}</p>
        {role && <p className="text-gray-500 text-sm">{role}</p>}
      </div>
    </div>
  )
}
