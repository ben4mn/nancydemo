import { useScrollReveal } from '../hooks/useScrollReveal'

export default function About() {
  const [ref, isVisible] = useScrollReveal()

  return (
    <section id="about" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          ref={ref}
          className={`grid lg:grid-cols-2 gap-16 items-center transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Image side */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-sage-100">
              <img
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80"
                alt="Montana real estate"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/30 to-transparent" />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -right-4 lg:-right-8 bg-white rounded-xl shadow-xl p-6 max-w-[240px]">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-sage-100 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-sage-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-sm font-semibold text-stone-800">#1 Agent</span>
              </div>
              <p className="text-xs text-stone-500 leading-relaxed">
                Top-ranked agent in the Manhattan, Amsterdam & Churchill area
              </p>
            </div>
          </div>

          {/* Text side */}
          <div>
            <span className="text-sage-600 text-xs font-semibold uppercase tracking-[0.2em]">
              About Nancy
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-stone-800 mt-4 mb-6 leading-tight">
              A Montana Native
              <br />
              Who Knows the Land
            </h2>
            <div className="space-y-4 text-stone-500 leading-relaxed">
              <p>
                Born and raised in Montana, I&apos;m a proud University of Montana alumna
                who has lived all over the United States — and I can tell you with
                certainty that southwest Montana is the most extraordinary place
                I&apos;ve ever called home.
              </p>
              <p>
                It&apos;s the kind people, the majestic mountains, and the endless
                outdoor opportunities that keep drawing me back. Whether I&apos;m
                mountain biking with my husband and children, tending to my
                backyard beehives, or helping a family find their dream property,
                I&apos;m happiest when I&apos;m out in this beautiful landscape.
              </p>
              <p>
                Finding clients their &ldquo;real estate gems&rdquo; is my specialty. With
                deep local knowledge and a genuine passion for this community, I&apos;m
                committed to guiding you to the perfect property — whether that&apos;s
                a family home in Manhattan, a sprawling ranch, or a piece of
                pristine Montana land.
              </p>
            </div>

            <div className="flex flex-wrap gap-6 mt-8 pt-8 border-t border-stone-100">
              {[
                { icon: '🏔️', text: 'Native Montanan' },
                { icon: '🎓', text: 'U of Montana Alum' },
                { icon: '🐝', text: 'Backyard Beekeeper' },
                { icon: '🚵', text: 'Mountain Biker' },
              ].map(({ icon, text }) => (
                <div key={text} className="flex items-center gap-2">
                  <span className="text-lg">{icon}</span>
                  <span className="text-sm text-stone-600 font-medium">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
