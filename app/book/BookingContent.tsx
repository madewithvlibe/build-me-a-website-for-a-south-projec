'use client';

import { useState, FormEvent, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { getAllLodges } from '@/lib/lodges-data';

export default function BookingContent() {
  const searchParams = useSearchParams();
  const lodgeParam = searchParams.get('lodge');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    lodge: lodgeParam || '',
    checkIn: '',
    checkOut: '',
    guests: '2',
    specialRequests: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const lodges = getAllLodges();

  useEffect(() => {
    if (lodgeParam) {
      setFormData((prev) => ({ ...prev, lodge: lodgeParam }));
    }
  }, [lodgeParam]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('success');
        setFormData({
          name: '',
          email: '',
          phone: '',
          lodge: '',
          checkIn: '',
          checkOut: '',
          guests: '2',
          specialRequests: '',
        });
      } else {
        setStatus('error');
        setErrorMessage(data.error || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      setStatus('error');
      setErrorMessage('Network error. Please check your connection and try again.');
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section className="section-padding bg-sand-50">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-6 bg-earth-100 p-8 md:p-12">
            <div className="space-y-4 mb-8">
              <h2 className="text-earth-900">Booking Inquiry</h2>
              <p className="text-earth-700 font-light">
                Submit your booking request and our reservations team will contact you within 24 hours
                to confirm availability and finalize your reservation.
              </p>
            </div>

            {/* Personal Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-earth-800 font-light mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-sand-50 border border-earth-300 text-earth-900 font-light
                           focus:outline-none focus:border-earth-700 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-earth-800 font-light mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-sand-50 border border-earth-300 text-earth-900 font-light
                           focus:outline-none focus:border-earth-700 transition-colors"
                />
              </div>
            </div>

            <div>
              <label htmlFor="phone" className="block text-earth-800 font-light mb-2">
                Phone Number *
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-sand-50 border border-earth-300 text-earth-900 font-light
                         focus:outline-none focus:border-earth-700 transition-colors"
              />
            </div>

            {/* Booking Details */}
            <div>
              <label htmlFor="lodge" className="block text-earth-800 font-light mb-2">
                Select Lodge *
              </label>
              <select
                id="lodge"
                name="lodge"
                value={formData.lodge}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-sand-50 border border-earth-300 text-earth-900 font-light
                         focus:outline-none focus:border-earth-700 transition-colors"
              >
                <option value="">Choose a lodge...</option>
                {lodges.map((lodge) => (
                  <option key={lodge.id} value={lodge.id}>
                    {lodge.name} - From R {lodge.pricePerNight.toLocaleString()}/night
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label htmlFor="checkIn" className="block text-earth-800 font-light mb-2">
                  Check-In Date *
                </label>
                <input
                  type="date"
                  id="checkIn"
                  name="checkIn"
                  value={formData.checkIn}
                  onChange={handleChange}
                  required
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-3 bg-sand-50 border border-earth-300 text-earth-900 font-light
                           focus:outline-none focus:border-earth-700 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="checkOut" className="block text-earth-800 font-light mb-2">
                  Check-Out Date *
                </label>
                <input
                  type="date"
                  id="checkOut"
                  name="checkOut"
                  value={formData.checkOut}
                  onChange={handleChange}
                  required
                  min={formData.checkIn || new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-3 bg-sand-50 border border-earth-300 text-earth-900 font-light
                           focus:outline-none focus:border-earth-700 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="guests" className="block text-earth-800 font-light mb-2">
                  Number of Guests *
                </label>
                <select
                  id="guests"
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-sand-50 border border-earth-300 text-earth-900 font-light
                           focus:outline-none focus:border-earth-700 transition-colors"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="specialRequests" className="block text-earth-800 font-light mb-2">
                Special Requests or Dietary Requirements
              </label>
              <textarea
                id="specialRequests"
                name="specialRequests"
                value={formData.specialRequests}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 bg-sand-50 border border-earth-300 text-earth-900 font-light
                         focus:outline-none focus:border-earth-700 transition-colors resize-y"
                placeholder="Let us know about any special occasions, dietary needs, or preferences..."
              />
            </div>

            {/* Status Messages */}
            {status === 'success' && (
              <div className="p-4 bg-safari-100 border border-safari-300 text-safari-800 font-light">
                Thank you for your booking inquiry! Our reservations team will contact you within
                24 hours to confirm availability and finalize your reservation.
              </div>
            )}

            {status === 'error' && (
              <div className="p-4 bg-sand-200 border border-earth-400 text-earth-900 font-light">
                {errorMessage}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={status === 'loading'}
              className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === 'loading' ? 'Submitting...' : 'Submit Booking Inquiry'}
            </button>

            <p className="text-sm text-earth-600 font-light text-center">
              * Required fields | By submitting, you agree to our booking terms and conditions
            </p>
          </form>

          {/* Booking Info */}
          <div className="mt-12 bg-earth-900 text-sand-50 p-8 space-y-4">
            <h3 className="text-sand-50">Booking Information</h3>
            <ul className="space-y-3 text-sand-200 font-light">
              <li className="flex items-start">
                <span className="text-sand-400 mr-3">•</span>
                Minimum stay: 2 nights (3 nights during peak season)
              </li>
              <li className="flex items-start">
                <span className="text-sand-400 mr-3">•</span>
                Check-in: 2:00 PM / Check-out: 10:00 AM
              </li>
              <li className="flex items-start">
                <span className="text-sand-400 mr-3">•</span>
                Full payment required 30 days before arrival
              </li>
              <li className="flex items-start">
                <span className="text-sand-400 mr-3">•</span>
                Cancellations: Full refund if cancelled 14+ days before arrival
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
