import PageHero from '../components/layout/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import Button from '../components/ui/Button'

const sections = [
  {
    subtitle: 'Step One',
    title: 'Get Pre-Approved',
    image:
      'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80',
    paragraphs: [
      'Before you start browsing listings, the most important step you can take is getting pre-approved for a mortgage. A pre-approval letter from your lender tells sellers that you are a serious, qualified buyer and gives you a clear picture of your budget.',
      'Work with a local lender who understands the Montana market. Interest rates, loan programs, and down payment requirements can vary widely, and a knowledgeable lender will help you find the best option for your situation whether you are a first-time buyer or purchasing a second home.',
      'Having your financing lined up before you start your search also speeds up the offer process. In a competitive market like the Gallatin Valley, being able to move quickly can make the difference between winning and losing your dream home.',
    ],
  },
  {
    subtitle: 'Step Two',
    title: 'Finding Your Home',
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
    paragraphs: [
      'With your budget established, the real fun begins. Nancy will set up a personalized property search based on your criteria, including location, size, features, acreage, and lifestyle preferences. New listings that match will be sent directly to your inbox.',
      'Montana real estate is diverse. A home search here might include everything from a downtown Bozeman loft to a 100-acre ranch in Gallatin Gateway. Nancy draws on over 15 years of local expertise to guide you toward neighborhoods and properties that truly fit your life.',
      'Expect to tour multiple properties. Nancy will point out details you might miss, from foundation concerns to water rights, helping you evaluate each home with confidence and clarity.',
    ],
  },
  {
    subtitle: 'Step Three',
    title: 'Making an Offer',
    image:
      'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80',
    paragraphs: [
      'When you find the right property, Nancy will prepare a competitive offer based on a thorough comparative market analysis. She will advise you on price, contingencies, earnest money, and closing timeline to give you the strongest position possible.',
      'Negotiations are a normal part of the process. Whether it is the purchase price, repair requests after an inspection, or closing cost credits, Nancy is an experienced negotiator who works hard to protect your interests while keeping the deal on track.',
    ],
  },
  {
    subtitle: 'Step Four',
    title: 'Closing the Deal',
    image:
      'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80',
    paragraphs: [
      'Once your offer is accepted, a series of important steps take place. A professional home inspection will identify any issues with the property, and an appraisal ordered by your lender will confirm the home\'s value. Nancy coordinates every detail so nothing falls through the cracks.',
      'Before closing day, you will do a final walkthrough to verify the property is in the agreed-upon condition. At the closing table, you will sign documents, transfer funds, and receive the keys to your new Montana home.',
      'Nancy stays with you through every step, from the first showing to the moment you walk through your front door. Her goal is to make the buying process as smooth and stress-free as possible.',
    ],
  },
]

export default function BuyersGuidePage() {
  return (
    <>
      <PageHero
        title="Buyer's Guide"
        subtitle="Your roadmap to purchasing a home in Montana"
        image="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1600&q=80"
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
            Ready to Start Your Search?
          </h2>
          <p className="text-white/70 mb-8 max-w-xl mx-auto">
            Whether you are buying your first home or your forever ranch,
            Nancy is here to guide you every step of the way.
          </p>
          <Button to="/contact" variant="accent">
            Contact Nancy
          </Button>
        </div>
      </section>
    </>
  )
}
