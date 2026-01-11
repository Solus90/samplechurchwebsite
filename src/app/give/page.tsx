'use client';

import { useState, useEffect } from 'react';
import client from '@/lib/sanity/client';
import { pageContentQuery } from '@/lib/sanity/queries';
import PortableText from '@/components/PortableText';

export default function Give() {
  const [amount, setAmount] = useState('');
  const [frequency, setFrequency] = useState('one-time');
  const [pageContent, setPageContent] = useState<any>(null);

  useEffect(() => {
    async function fetchGiveData() {
      try {
        if (process.env.NEXT_PUBLIC_SANITY_PROJECT_ID && process.env.NEXT_PUBLIC_SANITY_PROJECT_ID !== 'dummy') {
          const data = await client.fetch(pageContentQuery, { page: 'give' });
          setPageContent(data);
        }
      } catch (error) {
        console.error('Error fetching give page content:', error);
      }
    }
    fetchGiveData();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement form submission
    console.log('Form submitted:', { amount, frequency });
    alert('Thank you for your generous heart! This is a demo page. Payment processing will be integrated when ready.');
    setAmount('');
  };

  const title = pageContent?.title || 'Give';
  const description = pageContent?.description || 'Thank you for your generous heart. Your giving helps us spread God\'s love and make a difference in our community.';

  return (
    <div className="container mx-auto px-4 py-20">
      <div className="max-w-2xl mx-auto">
        <h1 className="mb-4 text-5xl font-bold text-gray-800 text-center">{title}</h1>
        <p className="mb-12 text-center text-lg text-gray-600">{description}</p>

        {pageContent?.content && pageContent.content.length > 0 && (
          <div className="mb-8">
            <PortableText content={pageContent.content} />
          </div>
        )}

        <div className="bg-white rounded-lg border border-gray-200 p-8 shadow-md">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-800">
                Amount ($)
              </label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                step="0.01"
                min="0"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-[#b8860b] focus:outline-none focus:ring-2 focus:ring-[#b8860b]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-800">
                Frequency
              </label>
              <select
                value={frequency}
                onChange={(e) => setFrequency(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-[#b8860b] focus:outline-none focus:ring-2 focus:ring-[#b8860b]"
              >
                <option value="one-time">One-time</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
              </select>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                className="w-full rounded-lg bg-[#b8860b] px-6 py-3 text-lg font-semibold text-white transition-colors hover:bg-[#9a7209]"
              >
                Continue to Payment
              </button>
            </div>
          </form>

          <p className="mt-6 text-center text-sm text-gray-500">
            This is a demo page. Payment processing will be integrated when ready.
          </p>
        </div>
      </div>
    </div>
  );
}
