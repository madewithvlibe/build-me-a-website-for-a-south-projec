import Link from 'next/link';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { getAllLodges } from '@/lib/lodges-data';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Accommodations - Duma Manzi Safari Lodge',
  description: 'Discover our three unique lodges: Sandstone, Fish Eagle, and Rock Lodge. Each offers distinct luxury and unforgettable wilderness experiences.',
};

export default function AccommodationsPage() {
  const lodges = getAllLodges();

  return (
    <>
      <Navigation />

      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center bg-gradient-to-br from-sand-200 to-earth-200 mt-20">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920')] bg-cover bg-center opacity-20"></div>
        <div className="relative container-custom text-center space-y-4">
          <h1 className="text-earth-900">Our Lodges</h1>
          <p className="text-xl text-earth-700 font-light max-w-2xl mx-auto">
            Three distinctive retreats, each offering a unique perspective on wilderness luxury
          </p>
        </div>
      </section>

      {/* Lodges Grid */}
      <section className="section-padding bg-sand-50">
        <div className="container-custom">
          <div className="space-y-24">
            {lodges.map((lodge, index) => (
              <div
                key={lodge.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:grid-flow-dense' : ''
                }`}
              >
                {/* Image */}
                <div
                  className={`aspect-[4/3] bg-gradient-to-br from-sand-300 to-earth-300 relative overflow-hidden ${
                    index % 2 === 1 ? 'lg:col-start-2' : ''
                  }`}
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${lodge.images[0]})` }}
                  ></div>
                </div>

                {/* Content */}
                <div className="space-y-6">
                  <div>
                    <h2 className="text-earth-900 mb-2">{lodge.name}</h2>
                    <p className="text-lg text-earth-600 font-light italic">
                      {lodge.tagline}
                    </p>
                  </div>

                  <p className="text-earth-700 font-light leading-relaxed">
                    {lodge.description.substring(0, 250)}...
                  </p>

                  <div className="grid grid-cols-3 gap-4 py-4 border-y border-earth-200">
                    <div>
                      <div className="text-2xl text-earth-900 font-light">
                        {lodge.bedrooms}
                      </div>
                      <div className="text-sm text-earth-600 font-light">Bedrooms</div>
                    </div>
                    <div>
                      <div className="text-2xl text-earth-900 font-light">
                        {lodge.bathrooms}
                      </div>
                      <div className="text-sm text-earth-600 font-light">Bathrooms</div>
                    </div>
                    <div>
                      <div className="text-2xl text-earth-900 font-light">
                        {lodge.maxGuests}
                      </div>
                      <div className="text-sm text-earth-600 font-light">Guests</div>
                    </div>
                  </div>

                  <div className="flex items-baseline space-x-2">
                    <span className="text-3xl text-earth-900 font-light">
                      R {lodge.pricePerNight.toLocaleString()}
                    </span>
                    <span className="text-earth-600 font-light">per night</span>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link
                      href={`/accommodations/${lodge.id}`}
                      className="btn-primary text-center"
                    >
                      View Details
                    </Link>
                    <Link
                      href={`/book?lodge=${lodge.id}`}
                      className="btn-secondary text-center"
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
