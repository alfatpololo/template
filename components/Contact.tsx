'use client';

import { useState } from 'react';
import type { LandingContact } from '@/lib/cms/types';

export default function Contact({ data }: { data?: LandingContact | null }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('');

    try {
      const formBody = new URLSearchParams({
        name: formData.name,
        email: formData.email,
        message: formData.message,
      }).toString();

      const response = await fetch('https://readdy.ai/api/form/d663uqsn78sauj0em5t0', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formBody,
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section className="py-24 px-6 bg-[#FAF8F5]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-[#3E2723] mb-4">{data?.title ?? 'Visit Us'}</h2>
          <p className="text-xl text-[#5D4037]">{data?.subtitle ?? "We'd love to see you"}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
              <h3 className="text-2xl font-bold text-[#3E2723] mb-6">Location & Hours</h3>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-[#6F4E37] rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <i className="ri-map-pin-line text-white text-xl"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-[#3E2723] mb-1">Address</h4>
                    <p className="text-[#5D4037] whitespace-pre-line">{data?.address ?? '123 Coffee Street, Downtown\nCity Center, ST 12345'}</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-[#6F4E37] rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <i className="ri-time-line text-white text-xl" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#3E2723] mb-1">Opening Hours</h4>
                    <p className="text-[#5D4037] whitespace-pre-line">{data?.hours ?? 'Monday - Friday: 7:00 AM - 8:00 PM\nSaturday - Sunday: 8:00 AM - 9:00 PM'}</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-[#6F4E37] rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <i className="ri-phone-line text-white text-xl" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#3E2723] mb-1">Phone</h4>
                    <p className="text-[#5D4037]">{data?.phone ?? '+1 (555) 123-4567'}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex gap-4">
                <a
                  href={data?.whatsapp_url ?? 'https://wa.me/1234567890'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 bg-[#25D366] text-white font-semibold rounded-full hover:bg-[#20BA5A] transition-all duration-300 flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <i className="ri-whatsapp-line text-xl" />
                  WhatsApp
                </a>
                <a
                  href={data?.instagram_url ?? 'https://instagram.com/yourcoffeeshop'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737] text-white font-semibold rounded-full hover:opacity-90 transition-all duration-300 flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <i className="ri-instagram-line text-xl" />
                  Instagram
                </a>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden shadow-lg h-80">
              <iframe
                title="Map"
                src={data?.map_embed_url ?? 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.2412648750455!2d-73.98784368459395!3d40.74844097932847!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus'}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-[#3E2723] mb-6">Send Us a Message</h3>
            <form id="contact-form" onSubmit={handleSubmit} data-readdy-form>
              <div className="mb-6">
                <label htmlFor="name" className="block text-[#3E2723] font-semibold mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-[#E8E4DC] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6F4E37] text-[#3E2723]"
                  placeholder="Your name"
                />
              </div>

              <div className="mb-6">
                <label htmlFor="email" className="block text-[#3E2723] font-semibold mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-[#E8E4DC] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6F4E37] text-[#3E2723]"
                  placeholder="your@email.com"
                />
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-[#3E2723] font-semibold mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  maxLength={500}
                  rows={5}
                  className="w-full px-4 py-3 border border-[#E8E4DC] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6F4E37] text-[#3E2723] resize-none"
                  placeholder="Your message (max 500 characters)"
                ></textarea>
                <p className="text-sm text-[#5D4037] mt-1">{formData.message.length}/500</p>
              </div>

              {submitStatus === 'success' && (
                <div className="mb-4 p-4 bg-green-100 text-green-700 rounded-xl">
                  Thank you! Your message has been sent successfully.
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="mb-4 p-4 bg-red-100 text-red-700 rounded-xl">
                  Oops! Something went wrong. Please try again.
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-[#6F4E37] text-white font-semibold rounded-full hover:bg-[#5a3d2b] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
