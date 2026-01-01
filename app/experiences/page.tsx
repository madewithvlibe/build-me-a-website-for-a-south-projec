import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Experiences - Duma Manzi Safari Lodge',
  description: 'Discover unforgettable safari experiences, from game drives to bush walks and starlit dinners in the African wilderness.',
};

const experiences = [
  {
    title: 'Game Drives',
    description: 'Embark on early morning or sunset game drives with our expert rangers. Witness the Big Five and countless other species in their natural habitat.',
    features: ['Experienced rangers', 'Open safari vehicles', 'Twice daily departures', 'Photography guidance'],
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800',
  },
  {
    title: 'Bush Walks',
    description: 'Experience the wilderness on foot. Learn about tracking, plants, insects, and the smaller wonders often missed from a vehicle.',
    features: ['Guided by armed rangers', 'Small groups only', 'Morning departures', 'All fitness levels'],
    image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?w=800',
  },
  {
    title: 'Birdwatching',
    description: 'With over 350 bird species recorded, Duma Manzi is a birdwatcher\'s paradise. Specialized birding drives and walks available.',
    features: ['Expert birding guides', 'Binoculars provided', 'Species checklists', 'Photography hides'],
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800',
  },
  {
    title: 'Sundowners',
    description: 'End your day with cocktails and canapés at our scenic lookout points, watching the African sun paint the sky in brilliant colors.',
    features: ['Premium beverages', 'Gourmet snacks', 'Scenic locations', 'Photo opportunities'],
    image: 'https://images.unsplash.com/photo-1513415564515-763d91423bdd?w=800',
  },
  {
    title: 'Bush Dinners',
    description: 'Dine under the stars in the heart of the wilderness. A magical evening of fine cuisine, wine, and traditional African entertainment.',
    features: ['Multi-course meals', 'Wine pairings', 'Traditional dancing', 'Bonfire storytelling'],
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800',
  },
  {
    title: 'Stargazing',
    description: 'Far from city lights, our clear night skies offer spectacular stargazing opportunities. Learn about constellations from our guides.',
    features: ['Telescopes available', 'Astronomy guides', 'Constellation maps', 'Night photography tips'],
    image: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=800',
  },
];

export default function ExperiencesPage() {
  return (
    <>
      <Navigation />

      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center bg-gradient-to-br from-sand-200 to-earth-200 mt-20">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1549366021-9f761d450615?w=1920')] bg-cover bg-center opacity-20"></div>
        <div className="relative container-custom text-center space-y-4">
          <h1 className="text-earth-900">Wilderness Experiences</h1>
          <p className="text-xl text-earth-700 font-light max-w-2xl mx-auto">
            Immerse yourself in the magic of the African bush
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="section-padding bg-sand-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-earth-900">Every Moment is an Adventure</h2>
            <p className="text-lg text-earth-700 font-light leading-relaxed">
              At Duma Manzi, we believe in creating experiences that go beyond typical safari activities.
              Our expert team designs each day to maximize your connection with nature, whether you are
              tracking wildlife on foot, enjoying a sundowner with panoramic views, or dining under the stars.
            </p>
          </div>
        </div>
      </section>

      {/* Experiences Grid */}
      <section className="section-padding bg-earth-100">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {experiences.map((experience, index) => (
              <div key={index} className="bg-sand-50 overflow-hidden">
                <div className="aspect-[16/9] relative overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center hover:scale-105 transition-transform duration-500"
                    style={{ backgroundImage: `url(${experience.image})` }}
                  ></div>
                </div>
                <div className="p-8 space-y-4">
                  <h3 className="text-2xl text-earth-900">{experience.title}</h3>
                  <p className="text-earth-700 font-light leading-relaxed">
                    {experience.description}
                  </p>
                  <ul className="space-y-2">
                    {experience.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start text-earth-700 font-light text-sm">
                        <span className="text-earth-600 mr-3">•</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-earth-900 text-sand-50">
        <div className="container-custom text-center space-y-6">
          <h2 className="text-sand-50">Ready for Your Adventure?</h2>
          <p className="text-xl text-sand-200 font-light max-w-3xl mx-auto">
            All experiences are included in your stay at Duma Manzi. Book your lodge today
            and start planning your perfect wilderness escape.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Link href="/accommodations" className="btn-primary bg-sand-50 text-earth-900 border-sand-50 hover:bg-sand-100 hover:border-sand-100">
              View Lodges
            </Link>
            <Link href="/contact" className="btn-secondary border-sand-200 text-sand-50 hover:bg-sand-50 hover:text-earth-900">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
