import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-earth-900 text-sand-100">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-serif font-light text-sand-50">Duma Manzi</h3>
            <p className="text-sm font-light text-sand-200">
              A sanctuary in the heart of the South African wilderness
            </p>
          </div>

          {/* Accommodations */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg text-sand-50">Accommodations</h4>
            <ul className="space-y-2 text-sm font-light">
              <li>
                <Link href="/accommodations/sandstone-lodge" className="text-sand-200 hover:text-sand-50 transition-colors">
                  Sandstone Lodge
                </Link>
              </li>
              <li>
                <Link href="/accommodations/fish-eagle-lodge" className="text-sand-200 hover:text-sand-50 transition-colors">
                  Fish Eagle Lodge
                </Link>
              </li>
              <li>
                <Link href="/accommodations/rock-lodge" className="text-sand-200 hover:text-sand-50 transition-colors">
                  Rock Lodge
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg text-sand-50">Quick Links</h4>
            <ul className="space-y-2 text-sm font-light">
              <li>
                <Link href="/experiences" className="text-sand-200 hover:text-sand-50 transition-colors">
                  Experiences
                </Link>
              </li>
              <li>
                <Link href="/weddings" className="text-sand-200 hover:text-sand-50 transition-colors">
                  Weddings
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sand-200 hover:text-sand-50 transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/book" className="text-sand-200 hover:text-sand-50 transition-colors">
                  Book Now
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg text-sand-50">Contact</h4>
            <ul className="space-y-2 text-sm font-light text-sand-200">
              <li>Mpumalanga, South Africa</li>
              <li>info@dumamanzi.co.za</li>
              <li>+27 (0)13 000 0000</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-earth-700">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm font-light text-sand-300">
              {currentYear} Duma Manzi. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm font-light">
              <a href="#" className="text-sand-300 hover:text-sand-50 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-sand-300 hover:text-sand-50 transition-colors">
                Terms & Conditions
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
