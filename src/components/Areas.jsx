import { useScrollReveal } from '../hooks/useScrollReveal'

const areas = [
  {
    name: 'Manhattan',
    description: 'Small-town charm in the heart of the Gallatin Valley. Agricultural roots, tight-knit community, and stunning mountain views.',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80',
    tag: 'Home Base',
  },
  {
    name: 'Bozeman',
    description: 'The cultural hub of southwest Montana. World-class dining, shopping, Montana State University, and easy access to Big Sky.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80',
    tag: 'City Living',
  },
  {
    name: 'Belgrade',
    description: 'A rapidly growing community with excellent schools, convenient airport access, and a welcoming neighborhood feel.',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=600&q=80',
    tag: 'Growing Fast',
  },
  {
    name: 'Big Sky',
    description: 'Montana\'s premier mountain resort destination. Luxury properties, ski-in/ski-out homes, and breathtaking alpine scenery.',
    image: 'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?auto=format&fit=crop&w=600&q=80',
    tag: 'Mountain Resort',
  },
  {
    name: 'Three Forks',
    description: 'Where three rivers converge. Rich history, incredible fishing, and affordable properties with wide-open spaces.',
    image: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=600&q=80',
    tag: 'River Country',
  },
  {
    name: 'Gallatin Gateway',
    description: 'The gateway to Yellowstone. Pastoral ranchland, equestrian properties, and unmatched access to outdoor recreation.',
    image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=600&q=80',
    tag: 'Ranch Living',
  },
]

export default function Areas() {
  const [ref, isVisible] = useScrollReveal()

  return (
    <section id="areas" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          ref={ref}
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <span className="text-sage-600 text-xs font-semibold uppercase tracking-[0.2em]">
            Service Areas
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-stone-800 mt-4 mb-4">
            Southwest Montana
          </h2>
          <p className="text-stone-500 leading-relaxed">
            From the vibrant streets of Bozeman to the quiet ranches of the
            Gallatin Valley, I serve communities across southwest Montana.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {areas.map(({ name, description, image, tag }, i) => (
            <div
              key={name}
              className={`group relative rounded-xl overflow-hidden aspect-[4/3] cursor-pointer transition-all duration-700 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: isVisible ? `${i * 80}ms` : '0ms' }}
            >
              <img
                src={image}
                alt={name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="inline-block text-sage-300 text-[10px] uppercase tracking-widest font-semibold mb-2">
                  {tag}
                </span>
                <h3 className="font-serif text-xl font-semibold text-white mb-2">
                  {name}
                </h3>
                <p className="text-white/70 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 max-h-0 group-hover:max-h-20 overflow-hidden">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
