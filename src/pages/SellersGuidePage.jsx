import PageHero from '../components/layout/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import Button from '../components/ui/Button'

const sections = [
  {
    subtitle: 'Step One',
    title: 'Pricing Your Home',
    image:
      'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80',
    paragraphs: [
      'Pricing your home correctly from the start is the single most important factor in a successful sale. Nancy prepares a detailed comparative market analysis that examines recent sales of similar properties in your area, current competition, and market trends specific to the Gallatin Valley.',
      'Overpricing leads to extended time on market and eventual price reductions, while underpricing leaves money on the table. Nancy\'s 15 years of local experience help you find the sweet spot that attracts qualified buyers and maximizes your return.',
      'She will walk you through the data and explain her pricing recommendation in plain language so you can make a confident, informed decision about your listing price.',
    ],
  },
  {
    subtitle: 'Step Two',
    title: 'Preparing for Sale',
    image:
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
    paragraphs: [
      'First impressions matter. Nancy and our marketing director Lisa Redfield will do a thorough walkthrough of your property and provide specific recommendations for staging, decluttering, and minor repairs that will make the biggest impact on buyers.',
      'From fresh paint and landscaping to furniture arrangement and lighting, small investments in presentation consistently deliver a strong return. Lisa\'s background in interior design means you get professional staging guidance at no additional cost.',
      'Curb appeal is especially important in Montana, where buyers often fall in love with a property before they step inside. We will help you make sure the exterior of your home is as inviting as the interior.',
    ],
  },
  {
    subtitle: 'Step Three',
    title: 'Marketing Strategy',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
    paragraphs: [
      'Every listing receives professional photography, virtual tours, and compelling property descriptions written to highlight your home\'s best features. In the Montana market, where many buyers are relocating from out of state, strong digital marketing is essential.',
      'Your property will be featured on all major real estate platforms, our website, targeted social media campaigns, and our email network of active buyers. Nancy\'s extensive network of agents and contacts throughout the Gallatin Valley ensures your listing reaches the right audience.',
      'For premium properties, we offer drone photography and video walkthroughs that showcase the land, views, and setting that make Montana real estate unique.',
    ],
  },
  {
    subtitle: 'Step Four',
    title: 'Negotiations & Closing',
    image:
      'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80',
    paragraphs: [
      'When offers come in, Nancy reviews every detail with you, including price, contingencies, financing terms, and closing timeline. She will help you evaluate each offer on its full merits, not just the number on the page.',
      'Counteroffers and negotiations are where experience matters most. Nancy is a skilled negotiator who protects your interests while keeping deals together. She handles inspection requests, appraisal issues, and buyer financing concerns with professionalism and transparency.',
      'From accepted offer to closing day, Nancy coordinates with the title company, lender, inspectors, and attorneys to ensure a smooth transaction. She stays on top of every deadline so you can focus on your next chapter.',
    ],
  },
]

export default function SellersGuidePage() {
  return (
    <>
      <PageHero
        title="Seller's Guide"
        subtitle="Maximize your property's value"
        image="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=80"
      />

      {sections.map((section, index) => (
        <section
          key={section.title}
          className={index % 2 === 0 ? 'bg-white' : 'bg-cream-100'}
        >
          <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Text */}
              <div className={index % 2 !== 0 ? 'lg:order-2' : ''}>
                <SectionHeading
                  subtitle={section.subtitle}
                  title={section.title}
                  align="left"
                />
                <div className="mt-6 space-y-4">
                  {section.paragraphs.map((p, i) => (
                    <p key={i} className="text-gray-600 leading-relaxed">
                      {p}
                    </p>
                  ))}
                </div>
              </div>

              {/* Image */}
              <div className={index % 2 !== 0 ? 'lg:order-1' : ''}>
                <img
                  src={section.image}
                  alt={section.title}
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="bg-navy-900">
        <div className="max-w-3xl mx-auto px-6 py-16 md:py-20 text-center">
          <h2 className="font-serif text-3xl md:text-4xl uppercase tracking-wider text-white mb-4">
            Thinking About Selling?
          </h2>
          <p className="text-white/70 mb-8 max-w-xl mx-auto">
            Get a complimentary market analysis and learn how Nancy can help
            you sell your property for top dollar.
          </p>
          <Button to="/contact" variant="accent">
            Get in Touch
          </Button>
        </div>
      </section>
    </>
  )
}
