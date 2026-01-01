import Link from 'next/link';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { images } from '@/lib/images';

export const dynamic = 'force-dynamic';

export default function Home() {
  return (
    <>
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-sand-200 via-earth-200 to-safari-200">
        <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: `url(${images.hero.main})` }}></div>
        <div className="relative container-custom text-center space-y-8">
          <h1 className="text-6xl md:text-8xl text-earth-900">
            Duma Manzi
          </h1>
          <p className="text-xl md:text-2xl text-earth-700 font-light max-w-3xl mx-auto">
            Where wilderness meets luxury in the heart of South Africa
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Link href="/accommodations" className="btn-primary">
              Explore Lodges
            </Link>
            <Link href="/book" className="btn-secondary">
              Book Your Stay
            </Link>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="section-padding bg-sand-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-earth-900">A Sanctuary in the Wild</h2>
            <p className="text-lg text-earth-700 font-light leading-relaxed">
              Nestled in the pristine landscapes of South Africa, Duma Manzi offers an unparalleled
              escape into nature. Our exclusive lodges provide the perfect balance of adventure and
              tranquility, where every moment is designed to reconnect you with the wilderness.
            </p>
          </div>
        </div>
      </section>

      {/* Lodges Overview */}
      <section className="section-padding bg-earth-100">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-earth-900 mb-4">Our Lodges</h2>
            <p className="text-lg text-earth-700 font-light">
              Three unique retreats, each offering distinct character and comfort
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Sandstone Lodge */}
            <Link href="/accommodations/sandstone-lodge" className="group">
              <div className="bg-sand-50 overflow-hidden transition-transform duration-300 group-hover:scale-105">
                <div className="aspect-[4/3] bg-gradient-to-br from-sand-300 to-sand-400 relative overflow-hidden">
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800')] bg-cover bg-center"></div>
                </div>
                <div className="p-8 space-y-4">
                  <h3 className="text-2xl text-earth-900">Sandstone Lodge</h3>
                  <p className="text-earth-700 font-light">
                    Warm earth tones and panoramic views of the savanna.
                    Perfect for families and groups seeking space and comfort.
                  </p>
                  <div className="text-earth-600 font-light pt-2">
                    From R 3,500 per night
                  </div>
                </div>
              </div>
            </Link>

            {/* Fish Eagle Lodge */}
            <Link href="/accommodations/fish-eagle-lodge" className="group">
              <div className="bg-sand-50 overflow-hidden transition-transform duration-300 group-hover:scale-105">
                <div className="aspect-[4/3] bg-gradient-to-br from-safari-300 to-safari-400 relative overflow-hidden">
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800')] bg-cover bg-center"></div>
                </div>
                <div className="p-8 space-y-4">
                  <h3 className="text-2xl text-earth-900">Fish Eagle Lodge</h3>
                  <p className="text-earth-700 font-light">
                    Perched beside a tranquil waterway, offering serenity and
                    exceptional birdwatching opportunities.
                  </p>
                  <div className="text-earth-600 font-light pt-2">
                    From R 4,200 per night
                  </div>
                </div>
              </div>
            </Link>

            {/* Rock Lodge */}
            <Link href="/accommodations/rock-lodge" className="group">
              <div className="bg-sand-50 overflow-hidden transition-transform duration-300 group-hover:scale-105">
                <div className="aspect-[4/3] bg-gradient-to-br from-earth-300 to-earth-400 relative overflow-hidden">
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800')] bg-cover bg-center"></div>
                </div>
                <div className="p-8 space-y-4">
                  <h3 className="text-2xl text-earth-900">Rock Lodge</h3>
                  <p className="text-earth-700 font-light">
                    Built into ancient rock formations, our most exclusive
                    and intimate retreat for couples and small groups.
                  </p>
                  <div className="text-earth-600 font-light pt-2">
                    From R 5,800 per night
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Experiences Preview */}
      <section className="section-padding bg-sand-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-earth-900">Unforgettable Experiences</h2>
              <p className="text-lg text-earth-700 font-light leading-relaxed">
                From sunrise game drives to starlit dinners in the bush, every moment
                at Duma Manzi is carefully crafted to immerse you in the magic of the
                African wilderness.
              </p>
              <ul className="space-y-3 text-earth-700 font-light">
                <li className="flex items-start">
                  <span className="text-earth-600 mr-3">•</span>
                  Guided game drives with expert rangers
                </li>
                <li className="flex items-start">
                  <span className="text-earth-600 mr-3">•</span>
                  Bush walks and nature trails
                </li>
                <li className="flex items-start">
                  <span className="text-earth-600 mr-3">•</span>
                  Birdwatching expeditions
                </li>
                <li className="flex items-start">
                  <span className="text-earth-600 mr-3">•</span>
                  Sundowner cocktails overlooking the plains
                </li>
              </ul>
              <Link href="/experiences" className="btn-secondary inline-block">
                Discover More
              </Link>
            </div>
            <div className="aspect-[4/3] bg-gradient-to-br from-safari-300 to-earth-300 relative overflow-hidden rounded-sm">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1549366021-9f761d450615?w=800')] bg-cover bg-center"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Weddings CTA */}
      <section className="section-padding bg-earth-900 text-sand-50">
        <div className="container-custom text-center space-y-6">
          <h2 className="text-sand-50">A Perfect Setting for Your Special Day</h2>
          <p className="text-xl text-sand-200 font-light max-w-3xl mx-auto">
            Exchange vows surrounded by the raw beauty of nature. Our dedicated wedding venue
            offers an enchanting backdrop for celebrations that will be remembered forever.
          </p>
          <Link href="/weddings" className="btn-secondary inline-block border-sand-200 text-sand-50 hover:bg-sand-50 hover:text-earth-900">
            Explore Wedding Packages
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
