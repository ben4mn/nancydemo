export default function PageHero({ title, subtitle, image }) {
  return (
    <section
      className="relative h-[40vh] min-h-[320px] bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: `url(${image})` }}
    >
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 text-center px-6">
        <h1 className="font-serif text-4xl md:text-5xl uppercase tracking-wider text-white">
          {title}
        </h1>
        {subtitle && (
          <p className="text-white/80 mt-4 text-lg max-w-xl mx-auto">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}
