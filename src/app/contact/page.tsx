'use client';

import { useState, useEffect } from 'react';
import client from '@/lib/sanity/client';
import { pageContentQuery } from '@/lib/sanity/queries';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [pageContent, setPageContent] = useState<any>(null);

  useEffect(() => {
    async function fetchContactData() {
      try {
        if (process.env.NEXT_PUBLIC_SANITY_PROJECT_ID && process.env.NEXT_PUBLIC_SANITY_PROJECT_ID !== 'dummy') {
          const data = await client.fetch(pageContentQuery, { page: 'contact' });
          setPageContent(data);
        }
      } catch (error) {
        console.error('Error fetching contact page content:', error);
      }
    }
    fetchContactData();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement form submission
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  const title = pageContent?.title || 'Contact Us';
  const description = pageContent?.description || 'We\'d love to hear from you! Please fill out the form below or reach out to us using the contact information provided.';
  const contactInfo = pageContent?.contactInfo || {
    address: '123 Church Street\nCity, State 12345',
    phone: '(555) 123-4567',
    email: 'info@church.com',
    serviceTimes: 'Sunday: 9:00 AM & 11:00 AM\nWednesday: 7:00 PM',
  };

  return (
    <div className="container mx-auto px-4 py-20">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-8 text-5xl font-bold text-gray-800">{title}</h1>
        <p className="mb-8 text-lg text-gray-600">{description}</p>
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="mb-4 text-2xl font-semibold text-gray-800">Get in Touch</h2>
            <div className="space-y-4 text-gray-600 whitespace-pre-line">
              {contactInfo.address && (
                <p>
                  <strong>Address:</strong>
                  <br />
                  {contactInfo.address}
                </p>
              )}
              {contactInfo.phone && (
                <p>
                  <strong>Phone:</strong> {contactInfo.phone}
                </p>
              )}
              {contactInfo.email && (
                <p>
                  <strong>Email:</strong> {contactInfo.email}
                </p>
              )}
              {contactInfo.serviceTimes && (
                <p>
                  <strong>Service Times:</strong>
                  <br />
                  {contactInfo.serviceTimes}
                </p>
              )}
            </div>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-gray-800"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 focus:border-[#b8860b] focus:outline-none focus:ring-2 focus:ring-[#b8860b]"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-gray-800"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 focus:border-[#b8860b] focus:outline-none focus:ring-2 focus:ring-[#b8860b]"
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-medium text-gray-800"
              >
                Message
              </label>
              <textarea
                id="message"
                required
                rows={6}
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 focus:border-[#b8860b] focus:outline-none focus:ring-2 focus:ring-[#b8860b]"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-[#b8860b] px-6 py-3 text-white transition-colors hover:bg-[#9a7209]"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
