import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Contact Us - Duma Manzi Safari Lodge',
  description: 'Get in touch with Duma Manzi. We are here to answer your questions and help plan your perfect wilderness escape.',
};

export default function ContactPage() {
  return (
    <>
      <Navigation />

      {/* Hero */}
      <section className="relative h-[50vh] flex items-center justify-center bg-gradient-to-br from-sand-200 to-earth-200 mt-20">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=1920')] bg-cover bg-center opacity-20"></div>
        <div className="relative container-custom text-center space-y-4">
          <h1 className="text-earth-900">Get in Touch</h1>
          <p className="text-xl text-earth-700 font-light max-w-2xl mx-auto">
            Let us help you plan your perfect wilderness escape
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-sand-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <h2 className="text-earth-900 mb-6">Send Us a Message</h2>
              <ContactForm />
            </div>

            {/* Contact Information */}
            <div className="space-y-12">
              <div>
                <h2 className="text-earth-900 mb-6">Contact Information</h2>
                <div className="space-y-6">
                  {/* Address */}
                  <div>
                    <h4 className="text-earth-800 mb-2">Location</h4>
                    <p className="text-earth-700 font-light">
                      Duma Manzi Safari Lodge<br />
                      Mpumalanga Province<br />
                      South Africa
                    </p>
                  </div>

                  {/* Phone */}
                  <div>
                    <h4 className="text-earth-800 mb-2">Phone</h4>
                    <p className="text-earth-700 font-light">
                      +27 (0)13 000 0000<br />
                      Mon - Sun: 8:00 AM - 8:00 PM SAST
                    </p>
                  </div>

                  {/* Email */}
                  <div>
                    <h4 className="text-earth-800 mb-2">Email</h4>
                    <p className="text-earth-700 font-light">
                      info@dumamanzi.co.za<br />
                      bookings@dumamanzi.co.za
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Info */}
              <div className="bg-earth-100 p-8 space-y-4">
                <h3 className="text-earth-900">Planning Your Visit</h3>
                <ul className="space-y-3 text-earth-700 font-light">
                  <li className="flex items-start">
                    <span className="text-earth-600 mr-3">•</span>
                    Check-in: 2:00 PM / Check-out: 10:00 AM
                  </li>
                  <li className="flex items-start">
                    <span className="text-earth-600 mr-3">•</span>
                    Minimum stay: 2 nights (3 nights during peak season)
                  </li>
                  <li className="flex items-start">
                    <span className="text-earth-600 mr-3">•</span>
                    Transfers from nearest airport available
                  </li>
                  <li className="flex items-start">
                    <span className="text-earth-600 mr-3">•</span>
                    Suitable for children 6 years and older
                  </li>
                  <li className="flex items-start">
                    <span className="text-earth-600 mr-3">•</span>
                    Best wildlife viewing: May - September
                  </li>
                </ul>
              </div>

              {/* Emergency Contact */}
              <div className="bg-earth-900 p-8 text-sand-50 space-y-4">
                <h3 className="text-sand-50">Emergency Contact</h3>
                <p className="text-sand-200 font-light">
                  For urgent matters or if you are a current guest requiring assistance:
                </p>
                <p className="text-2xl font-light">
                  +27 (0)82 000 0000
                </p>
                <p className="text-sm text-sand-300 font-light">
                  Available 24/7
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section (Placeholder) */}
      <section className="section-padding bg-earth-100">
        <div className="container-custom">
          <h2 className="text-earth-900 mb-12 text-center">Find Us</h2>
          <div className="aspect-[16/9] bg-gradient-to-br from-sand-300 to-earth-300 flex items-center justify-center">
            <p className="text-earth-700 font-light">
              Map location available upon booking confirmation
            </p>
          </div>
          <p className="text-center text-earth-600 font-light mt-6">
            Detailed directions and GPS coordinates will be provided with your booking confirmation
          </p>
        </div>
      </section>

      <Footer />
    </>
  );
}
