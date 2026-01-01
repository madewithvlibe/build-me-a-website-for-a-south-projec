import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { getLodge, getAllLodges } from '@/lib/lodges-data';

export const dynamic = 'force-dynamic';

export async function generateStaticParams() {
  const lodges = getAllLodges();
  return lodges.map((lodge) => ({
    slug: lodge.id,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const lodge = getLodge(slug);

  if (!lodge) {
    return {
      title: 'Lodge Not Found - Duma Manzi',
    };
  }

  return {
    title: `${lodge.name} - Duma Manzi Safari Lodge`,
    description: lodge.description,
  };
}

export default async function LodgePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const lodge = getLodge(slug);

  if (!lodge) {
    notFound();
  }

  return (
    <>
      <Navigation />

      {/* Hero */}
      <section className="relative h-[70vh] flex items-end mt-20">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${lodge.images[0]})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-earth-900/80 to-transparent"></div>
        </div>
        <div className="relative container-custom pb-12 text-sand-50 space-y-4">
          <h1 className="text-sand-50">{lodge.name}</h1>
          <p className="text-2xl font-light italic">{lodge.tagline}</p>
        </div>
      </section>

      {/* Overview */}
      <section className="section-padding bg-sand-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-earth-900 mb-6">About This Lodge</h2>
                <p className="text-lg text-earth-700 font-light leading-relaxed">
                  {lodge.description}
                </p>
              </div>

              {/* Key Features */}
              <div>
                <h3 className="text-earth-900 mb-4">Key Features</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {lodge.features.map((feature, index) => (
                    <li key={index} className="flex items-start text-earth-700 font-light">
                      <span className="text-earth-600 mr-3">•</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Amenities */}
              <div>
                <h3 className="text-earth-900 mb-4">Amenities</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {lodge.amenities.map((amenity, index) => (
                    <li key={index} className="flex items-start text-earth-700 font-light">
                      <span className="text-earth-600 mr-3">•</span>
                      {amenity}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-earth-100 p-8 sticky top-24 space-y-6">
                <div>
                  <div className="text-sm text-earth-600 font-light mb-2">From</div>
                  <div className="flex items-baseline space-x-2">
                    <span className="text-4xl text-earth-900 font-light">
                      R {lodge.pricePerNight.toLocaleString()}
                    </span>
                    <span className="text-earth-600 font-light">/ night</span>
                  </div>
                </div>

                <div className="space-y-3 py-6 border-y border-earth-200">
                  <div className="flex justify-between">
                    <span className="text-earth-600 font-light">Bedrooms</span>
                    <span className="text-earth-900 font-light">{lodge.bedrooms}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-earth-600 font-light">Bathrooms</span>
                    <span className="text-earth-900 font-light">{lodge.bathrooms}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-earth-600 font-light">Max Guests</span>
                    <span className="text-earth-900 font-light">{lodge.maxGuests}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <Link
                    href={`/book?lodge=${lodge.id}`}
                    className="btn-primary w-full text-center block"
                  >
                    Book This Lodge
                  </Link>
                  <Link
                    href="/contact"
                    className="btn-secondary w-full text-center block"
                  >
                    Enquire Now
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="section-padding bg-earth-100">
        <div className="container-custom">
          <h2 className="text-earth-900 mb-12 text-center">Gallery</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {lodge.images.map((image, index) => (
              <div
                key={index}
                className="aspect-[4/3] bg-gradient-to-br from-sand-300 to-earth-300 relative overflow-hidden"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center hover:scale-105 transition-transform duration-500"
                  style={{ backgroundImage: `url(${image})` }}
                ></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Other Lodges */}
      <section className="section-padding bg-sand-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-earth-900 mb-4">Explore Other Lodges</h2>
            <p className="text-lg text-earth-700 font-light">
              Each lodge offers a unique wilderness experience
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {getAllLodges()
              .filter((l) => l.id !== lodge.id)
              .map((otherLodge) => (
                <Link
                  key={otherLodge.id}
                  href={`/accommodations/${otherLodge.id}`}
                  className="group"
                >
                  <div className="bg-earth-100 overflow-hidden transition-transform duration-300 group-hover:scale-105">
                    <div className="aspect-[4/3] relative overflow-hidden">
                      <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${otherLodge.images[0]})` }}
                      ></div>
                    </div>
                    <div className="p-6 space-y-2">
                      <h3 className="text-xl text-earth-900">{otherLodge.name}</h3>
                      <p className="text-earth-600 font-light text-sm">
                        From R {otherLodge.pricePerNight.toLocaleString()} per night
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
