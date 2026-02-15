import SectionHeading from '../../components/ui/SectionHeading'
import Button from '../../components/ui/Button'
import { useScrollReveal } from '../../hooks/useScrollReveal'

const badges = [
  {
    label: 'Native Montanan',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
  },
  {
    label: 'U of Montana Alum',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 00-.491 6.347A48.62 48.62 0 0112 20.904a48.62 48.62 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.636 50.636 0 00-2.658-.813A59.906 59.906 0 0112 3.493a59.903 59.903 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
      </svg>
    ),
  },
  {
    label: 'Backyard Beekeeper',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
      </svg>
    ),
  },
  {
    label: 'Mountain Biker',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
      </svg>
    ),
  },
]

export default function HomeAbout() {
  const [ref, isVisible] = useScrollReveal()

  return (
    <section className="py-20">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto px-6 reveal ${isVisible ? 'visible' : ''}`}
      >
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Image */}
          <div className="relative">
            {/* Accent offset box */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-teal-500 hidden lg:block" />
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80"
              alt="Nancy Clark, Montana real estate agent"
              className="relative z-10 w-full aspect-[3/4] object-cover"
            />
          </div>

          {/* Right: Content */}
          <div>
            <SectionHeading
              subtitle="About Nancy"
              title="Your Montana Real Estate Expert"
              align="left"
            />

            <div className="mt-6 space-y-4 text-gray-600 leading-relaxed">
              <p>
                Born and raised in the Gallatin Valley, Nancy has called Montana home her entire
                life. After graduating from the University of Montana, she built a career rooted in
                her deep knowledge of the land and the communities that make this corner of the
                West so special.
              </p>
              <p>
                With over 15 years of experience in residential, ranch, and land transactions,
                Nancy has guided hundreds of families to their dream properties. Her approach is
                simple: listen first, work hard, and treat every client like a neighbor.
              </p>
              <p>
                When she is not showing homes, you will find Nancy tending her backyard beehives,
                riding singletrack in the Bridger Mountains, or cheering on the Grizzlies. She
                lives in Manhattan with her husband, two kids, and a loyal border collie named
                Hank.
              </p>
            </div>

            {/* Badges */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              {badges.map((badge) => (
                <div
                  key={badge.label}
                  className="flex items-center gap-3 text-sm text-navy-700 font-medium"
                >
                  <span className="text-teal-500">{badge.icon}</span>
                  {badge.label}
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Button to="/team">Meet the Team</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
