import Link from 'next/link';
import Image from 'next/image';
import client from '@/lib/sanity/client';
import { eventsQuery, pageContentQuery } from '@/lib/sanity/queries';
import { urlFor } from '@/lib/sanity/client';

interface Event {
  _id: string;
  title: string;
  description?: string;
  date: string;
  location?: string;
  image?: any;
}

export default async function Events() {
  let events: Event[] = [];
  let pageContent: any = null;
  
  try {
    if (process.env.NEXT_PUBLIC_SANITY_PROJECT_ID && process.env.NEXT_PUBLIC_SANITY_PROJECT_ID !== 'dummy') {
      [events, pageContent] = await Promise.all([
        client.fetch(eventsQuery),
        client.fetch(pageContentQuery, { page: 'events' }),
      ]);
    }
  } catch (error) {
    console.error('Error fetching events:', error);
  }

  const title = pageContent?.title || 'Upcoming Events';
  const description = pageContent?.description;

  // Filter to show only upcoming events
  const now = new Date();
  const upcomingEvents = events.filter(
    (event) => new Date(event.date) >= now
  );

  if (upcomingEvents.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20">
        <h1 className="mb-4 text-5xl font-bold text-gray-800 text-center">{title}</h1>
        {description && (
          <p className="mb-8 text-center text-lg text-gray-600">{description}</p>
        )}
        <p className="text-center text-lg text-gray-600">
          No upcoming events scheduled. Check back soon!
        </p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-20">
      <h1 className="mb-4 text-5xl font-bold text-gray-800 text-center">{title}</h1>
      {description && (
        <p className="mb-12 text-center text-lg text-gray-600 max-w-2xl mx-auto">{description}</p>
      )}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {upcomingEvents.map((event) => (
          <div
            key={event._id}
            className="bg-white rounded-lg border border-gray-200 p-6 shadow-md hover:shadow-lg transition-shadow"
          >
            {event.image && (
              <div className="mb-4 aspect-video w-full overflow-hidden rounded-lg">
                <Image
                  src={urlFor(event.image).width(800).height(450).url()}
                  alt={event.title}
                  width={800}
                  height={450}
                  className="h-full w-full object-cover"
                />
              </div>
            )}
            <h2 className="mb-2 text-2xl font-semibold text-gray-800">
              {event.title}
            </h2>
            {event.description && (
              <p className="mb-4 text-gray-600">
                {event.description}
              </p>
            )}
            <div className="space-y-2 text-sm text-gray-600">
              <p>
                <strong>Date:</strong>{' '}
                {new Date(event.date).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: 'numeric',
                  minute: '2-digit',
                })}
              </p>
              {event.location && (
                <p>
                  <strong>Location:</strong> {event.location}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
