import PageHero from '../components/layout/PageHero'
import ContactForm from '../components/ui/ContactForm'

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="We'd love to hear from you"
        image="https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1600&q=80"
      />

      <section className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact form */}
          <div className="lg:col-span-3">
            <h2 className="font-serif text-2xl uppercase tracking-wider text-navy-700 mb-2">
              Send Us a Message
            </h2>
            <p className="text-gray-500 mb-8">
              Fill out the form below and we'll get back to you as soon as
              possible.
            </p>
            <ContactForm />
          </div>

          {/* Contact info sidebar */}
          <div className="lg:col-span-2 space-y-6">
            {/* Office */}
            <div className="bg-cream-100 p-6">
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-10 h-10 bg-navy-700 flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-serif text-lg uppercase tracking-wider text-navy-700 mb-1">
                    Office Location
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Nancy Clark Real Estate
                    <br />
                    205 W Main Street
                    <br />
                    Manhattan, MT 59741
                  </p>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-cream-100 p-6">
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-10 h-10 bg-navy-700 flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-serif text-lg uppercase tracking-wider text-navy-700 mb-1">
                    Phone
                  </h3>
                  <div className="space-y-1 text-sm">
                    <a
                      href="tel:4065799190"
                      className="block text-gray-600 hover:text-teal-500 transition-colors"
                    >
                      Direct: (406) 579-9190
                    </a>
                    <a
                      href="tel:4062845550"
                      className="block text-gray-600 hover:text-teal-500 transition-colors"
                    >
                      Office: (406) 284-5550
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-cream-100 p-6">
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-10 h-10 bg-navy-700 flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-serif text-lg uppercase tracking-wider text-navy-700 mb-1">
                    Office Hours
                  </h3>
                  <div className="text-gray-600 text-sm space-y-0.5">
                    <p>Monday - Friday: 9:00 AM - 5:00 PM</p>
                    <p>Saturday: 10:00 AM - 3:00 PM</p>
                    <p>Sunday: By Appointment</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="bg-cream-100 p-6">
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-10 h-10 bg-navy-700 flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-serif text-lg uppercase tracking-wider text-navy-700 mb-1">
                    Email
                  </h3>
                  <a
                    href="mailto:nancy@nancyclarkrealestate.com"
                    className="text-gray-600 hover:text-teal-500 transition-colors text-sm"
                  >
                    nancy@nancyclarkrealestate.com
                  </a>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="bg-gray-100 aspect-[4/3] flex items-center justify-center">
              <div className="text-center">
                <svg
                  className="w-12 h-12 text-gray-300 mx-auto mb-3"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z"
                  />
                </svg>
                <p className="text-gray-400 text-sm font-semibold uppercase tracking-[0.15em]">
                  Map Coming Soon
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
