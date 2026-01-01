import { Suspense } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import BookingContent from './BookingContent';

export const dynamic = 'force-dynamic';

export default function BookPage() {
  return (
    <>
      <Navigation />

      {/* Hero */}
      <section className="relative h-[50vh] flex items-center justify-center bg-gradient-to-br from-sand-200 to-earth-200 mt-20">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1920')] bg-cover bg-center opacity-20"></div>
        <div className="relative container-custom text-center space-y-4">
          <h1 className="text-earth-900">Book Your Stay</h1>
          <p className="text-xl text-earth-700 font-light max-w-2xl mx-auto">
            Begin your wilderness adventure at Duma Manzi
          </p>
        </div>
      </section>

      <Suspense fallback={<div className="section-padding bg-sand-50"><div className="container-custom text-center">Loading...</div></div>}>
        <BookingContent />
      </Suspense>

      <Footer />
    </>
  );
}

