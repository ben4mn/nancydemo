export default function SectionHeading({
  subtitle,
  title,
  description,
  align = 'center',
  light = false,
}) {
  const isCenter = align === 'center'

  return (
    <div className={isCenter ? 'text-center' : 'text-left'}>
      {subtitle && (
        <p className="uppercase tracking-[0.15em] text-sm font-semibold text-teal-500 mb-2">
          {subtitle}
        </p>
      )}

      <h2
        className={`font-serif text-3xl md:text-4xl uppercase tracking-wider mb-4 ${
          light ? 'text-white' : 'text-navy-700'
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`text-gray-500 max-w-2xl ${
            isCenter ? 'mx-auto' : ''
          }`}
        >
          {description}
        </p>
      )}
    </div>
  )
}
