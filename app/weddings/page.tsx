import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { images } from '@/lib/images';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Weddings & Events - Duma Manzi Safari Lodge',
  description: 'Exchange vows in the heart of the African wilderness. Duma Manzi offers an unforgettable setting for weddings and special celebrations.',
};

export default function WeddingsPage() {
  return (
    <>
      <Navigation />

      {/* Hero */}
      <section className="relative h-[70vh] flex items-center justify-center mt-20">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${images.venue.main})` }}>
          <div className="absolute inset-0 bg-gradient-to-b from-earth-900/40 to-earth-900/70"></div>
        </div>
        <div className="relative container-custom text-center space-y-6 text-sand-50">
          <h1 className="text-sand-50">Wilderness Weddings</h1>
          <p className="text-2xl font-light max-w-3xl mx-auto">
            Begin your forever surrounded by the timeless beauty of the African bush
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="section-padding bg-sand-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-earth-900">A Celebration Like No Other</h2>
            <p className="text-lg text-earth-700 font-light leading-relaxed">
              At Duma Manzi, we believe your wedding day should be as unique as your love story.
              Our dedicated wedding venue offers an enchanting setting where raw natural beauty
              meets refined elegance. From intimate ceremonies to grand celebrations, we create
              unforgettable moments in the heart of the wilderness.
            </p>
          </div>
        </div>
      </section>

      {/* Venue Features */}
      <section className="section-padding bg-earth-100">
        <div className="container-custom">
          <h2 className="text-earth-900 mb-12 text-center">The Venue</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
            <div className="aspect-[4/3] relative overflow-hidden">
              <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${images.venue.ceremony})` }}></div>
            </div>
            <div className="space-y-6">
              <h3 className="text-earth-900">Ceremony Spaces</h3>
              <p className="text-earth-700 font-light leading-relaxed">
                Choose from multiple ceremony locations, each offering breathtaking backdrops.
                Exchange vows on our hilltop overlooking the savanna, beside the tranquil waterway,
                or in our open-air pavilion framed by ancient trees.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start text-earth-700 font-light">
                  <span className="text-earth-600 mr-3">•</span>
                  Capacity: Up to 120 guests
                </li>
                <li className="flex items-start text-earth-700 font-light">
                  <span className="text-earth-600 mr-3">•</span>
                  Multiple ceremony location options
                </li>
                <li className="flex items-start text-earth-700 font-light">
                  <span className="text-earth-600 mr-3">•</span>
                  Weather contingency plans included
                </li>
                <li className="flex items-start text-earth-700 font-light">
                  <span className="text-earth-600 mr-3">•</span>
                  Professional sound system
                </li>
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6 lg:order-2">
              <h3 className="text-earth-900">Reception Area</h3>
              <p className="text-earth-700 font-light leading-relaxed">
                Our reception area seamlessly blends indoor elegance with outdoor charm. Enjoy
                dinner under the stars or in our beautifully appointed pavilion, with floor-to-ceiling
                windows that bring the wilderness inside.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start text-earth-700 font-light">
                  <span className="text-earth-600 mr-3">•</span>
                  Indoor/outdoor dining options
                </li>
                <li className="flex items-start text-earth-700 font-light">
                  <span className="text-earth-600 mr-3">•</span>
                  Full bar service
                </li>
                <li className="flex items-start text-earth-700 font-light">
                  <span className="text-earth-600 mr-3">•</span>
                  Dance floor and lighting
                </li>
                <li className="flex items-start text-earth-700 font-light">
                  <span className="text-earth-600 mr-3">•</span>
                  Bonfire area for evening celebrations
                </li>
              </ul>
            </div>
            <div className="aspect-[4/3] relative overflow-hidden lg:order-1">
              <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${images.venue.reception})` }}></div>
            </div>
          </div>
        </div>
      </section>

      {/* Wedding Packages */}
      <section className="section-padding bg-sand-50">
        <div className="container-custom">
          <h2 className="text-earth-900 mb-12 text-center">Wedding Packages</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Intimate Package */}
            <div className="bg-earth-100 p-8 space-y-6">
              <div>
                <h3 className="text-2xl text-earth-900 mb-2">Intimate</h3>
                <p className="text-earth-600 font-light">Up to 30 guests</p>
              </div>
              <div className="text-3xl text-earth-900 font-light">
                From R 85,000
              </div>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start text-earth-700 font-light">
                  <span className="text-earth-600 mr-3">•</span>
                  Ceremony setup and coordination
                </li>
                <li className="flex items-start text-earth-700 font-light">
                  <span className="text-earth-600 mr-3">•</span>
                  3-course meal
                </li>
                <li className="flex items-start text-earth-700 font-light">
                  <span className="text-earth-600 mr-3">•</span>
                  Beverages (5 hours)
                </li>
                <li className="flex items-start text-earth-700 font-light">
                  <span className="text-earth-600 mr-3">•</span>
                  Bridal suite accommodation
                </li>
                <li className="flex items-start text-earth-700 font-light">
                  <span className="text-earth-600 mr-3">•</span>
                  Basic décor package
                </li>
              </ul>
            </div>

            {/* Classic Package */}
            <div className="bg-earth-700 text-sand-50 p-8 space-y-6 transform scale-105 shadow-xl">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-2xl mb-2">Classic</h3>
                  <p className="text-sand-200 font-light">Up to 80 guests</p>
                </div>
                <span className="text-xs bg-sand-50 text-earth-900 px-3 py-1">Popular</span>
              </div>
              <div className="text-3xl font-light">
                From R 180,000
              </div>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start text-sand-100 font-light">
                  <span className="text-sand-300 mr-3">•</span>
                  All Intimate package features
                </li>
                <li className="flex items-start text-sand-100 font-light">
                  <span className="text-sand-300 mr-3">•</span>
                  4-course gourmet meal
                </li>
                <li className="flex items-start text-sand-100 font-light">
                  <span className="text-sand-300 mr-3">•</span>
                  Premium bar service
                </li>
                <li className="flex items-start text-sand-100 font-light">
                  <span className="text-sand-300 mr-3">•</span>
                  Accommodation for 20 guests
                </li>
                <li className="flex items-start text-sand-100 font-light">
                  <span className="text-sand-300 mr-3">•</span>
                  Premium décor & lighting
                </li>
                <li className="flex items-start text-sand-100 font-light">
                  <span className="text-sand-300 mr-3">•</span>
                  Wedding coordinator
                </li>
              </ul>
            </div>

            {/* Grand Package */}
            <div className="bg-earth-100 p-8 space-y-6">
              <div>
                <h3 className="text-2xl text-earth-900 mb-2">Grand</h3>
                <p className="text-earth-600 font-light">Up to 120 guests</p>
              </div>
              <div className="text-3xl text-earth-900 font-light">
                From R 320,000
              </div>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start text-earth-700 font-light">
                  <span className="text-earth-600 mr-3">•</span>
                  All Classic package features
                </li>
                <li className="flex items-start text-earth-700 font-light">
                  <span className="text-earth-600 mr-3">•</span>
                  5-course fine dining experience
                </li>
                <li className="flex items-start text-earth-700 font-light">
                  <span className="text-earth-600 mr-3">•</span>
                  Top-shelf bar service
                </li>
                <li className="flex items-start text-earth-700 font-light">
                  <span className="text-earth-600 mr-3">•</span>
                  Accommodation for 40 guests
                </li>
                <li className="flex items-start text-earth-700 font-light">
                  <span className="text-earth-600 mr-3">•</span>
                  Luxury décor & entertainment
                </li>
                <li className="flex items-start text-earth-700 font-light">
                  <span className="text-earth-600 mr-3">•</span>
                  Full event planning team
                </li>
                <li className="flex items-start text-earth-700 font-light">
                  <span className="text-earth-600 mr-3">•</span>
                  Next-day brunch included
                </li>
              </ul>
            </div>
          </div>

          <p className="text-center text-earth-600 font-light">
            All packages can be customized to suit your vision. Contact us for a detailed quote.
          </p>
        </div>
      </section>

      {/* Additional Services */}
      <section className="section-padding bg-earth-100">
        <div className="container-custom">
          <h2 className="text-earth-900 mb-12 text-center">Additional Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center space-y-3">
              <h4 className="text-earth-900">Photography</h4>
              <p className="text-earth-700 font-light text-sm">
                Professional photographers familiar with our unique lighting and landscapes
              </p>
            </div>
            <div className="text-center space-y-3">
              <h4 className="text-earth-900">Catering</h4>
              <p className="text-earth-700 font-light text-sm">
                Custom menus featuring local cuisine and international fine dining
              </p>
            </div>
            <div className="text-center space-y-3">
              <h4 className="text-earth-900">Entertainment</h4>
              <p className="text-earth-700 font-light text-sm">
                Live music, traditional dancers, DJs, and unique bush experiences
              </p>
            </div>
            <div className="text-center space-y-3">
              <h4 className="text-earth-900">Coordination</h4>
              <p className="text-earth-700 font-light text-sm">
                Full planning and day-of coordination to ensure a seamless celebration
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-earth-900 text-sand-50">
        <div className="container-custom text-center space-y-6">
          <h2 className="text-sand-50">Start Planning Your Dream Wedding</h2>
          <p className="text-xl text-sand-200 font-light max-w-3xl mx-auto">
            Our wedding team is ready to help you create an unforgettable celebration.
            Get in touch to schedule a venue tour or request a detailed proposal.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Link href="/contact?inquiry=wedding" className="btn-primary bg-sand-50 text-earth-900 border-sand-50 hover:bg-sand-100 hover:border-sand-100">
              Request Proposal
            </Link>
            <Link href="/contact" className="btn-secondary border-sand-200 text-sand-50 hover:bg-sand-50 hover:text-earth-900">
              Schedule a Tour
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
