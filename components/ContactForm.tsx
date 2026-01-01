'use client';

import { useState, FormEvent } from 'react';

interface ContactFormProps {
  inquiryType?: string;
}

export default function ContactForm({ inquiryType = 'general' }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    inquiry_type: inquiryType,
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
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
          message: '',
          inquiry_type: inquiryType,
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
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Name */}
      <div>
        <label htmlFor="name" className="block text-earth-800 font-light mb-2">
          Name *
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

      {/* Email */}
      <div>
        <label htmlFor="email" className="block text-earth-800 font-light mb-2">
          Email *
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

      {/* Phone */}
      <div>
        <label htmlFor="phone" className="block text-earth-800 font-light mb-2">
          Phone Number
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className="w-full px-4 py-3 bg-sand-50 border border-earth-300 text-earth-900 font-light
                     focus:outline-none focus:border-earth-700 transition-colors"
        />
      </div>

      {/* Inquiry Type */}
      <div>
        <label htmlFor="inquiry_type" className="block text-earth-800 font-light mb-2">
          Inquiry Type
        </label>
        <select
          id="inquiry_type"
          name="inquiry_type"
          value={formData.inquiry_type}
          onChange={handleChange}
          className="w-full px-4 py-3 bg-sand-50 border border-earth-300 text-earth-900 font-light
                     focus:outline-none focus:border-earth-700 transition-colors"
        >
          <option value="general">General Inquiry</option>
          <option value="booking">Booking Inquiry</option>
          <option value="wedding">Wedding & Events</option>
          <option value="group">Group Booking</option>
          <option value="other">Other</option>
        </select>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="block text-earth-800 font-light mb-2">
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={6}
          className="w-full px-4 py-3 bg-sand-50 border border-earth-300 text-earth-900 font-light
                     focus:outline-none focus:border-earth-700 transition-colors resize-y"
        />
      </div>

      {/* Status Messages */}
      {status === 'success' && (
        <div className="p-4 bg-safari-100 border border-safari-300 text-safari-800 font-light">
          Thank you for contacting us! We will respond within 24 hours.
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
        {status === 'loading' ? 'Sending...' : 'Send Message'}
      </button>

      <p className="text-sm text-earth-600 font-light text-center">
        * Required fields
      </p>
    </form>
  );
}
