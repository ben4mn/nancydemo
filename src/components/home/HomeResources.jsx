import Button from '../../components/ui/Button'
import { useScrollReveal } from '../../hooks/useScrollReveal'

const resources = [
  {
    title: "Buyer's Guide",
    description:
      'Everything you need to know about purchasing property in Montana, from financing to closing day.',
    to: '/buyers-guide',
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
        />
      </svg>
    ),
  },
  {
    title: 'Search Homes',
    description:
      'Browse active listings across the Gallatin Valley, from mountain retreats to downtown residences.',
    to: '/home-search',
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
        />
      </svg>
    ),
  },
  {
    title: "Seller's Guide",
    description:
      'Learn how to prepare, price, and market your property to achieve the best possible outcome.',
    to: '/sellers-guide',
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
]

export default function HomeResources() {
  const [ref, isVisible] = useScrollReveal()

  return (
    <section className="bg-cream-100 py-16 md:py-20">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto px-6 reveal ${isVisible ? 'visible' : ''}`}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {resources.map((item) => (
            <div
              key={item.title}
              className="bg-white p-8 text-center hover:shadow-lg transition-shadow duration-300"
            >
              <div className="text-teal-500 mb-4 flex justify-center">{item.icon}</div>
              <h3 className="font-serif text-xl uppercase tracking-wider text-navy-700 mb-3">
                {item.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">{item.description}</p>
              <Button variant="secondary" to={item.to}>
                Learn More
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
