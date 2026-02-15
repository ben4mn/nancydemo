import { Link } from 'react-router-dom'

export default function NeighborhoodCard({ neighborhood }) {
  const { name, tagline, image, slug } = neighborhood

  return (
    <Link
      to={slug ? `/neighborhoods/${slug}` : '/neighborhoods'}
      className="group block relative overflow-hidden aspect-[3/4]"
    >
      <img
        src={image}
        alt={name}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <h3 className="font-serif text-xl uppercase tracking-wider text-white mb-1">
          {name}
        </h3>
        {tagline && (
          <p className="text-white/70 text-sm">{tagline}</p>
        )}
      </div>
    </Link>
  )
}
