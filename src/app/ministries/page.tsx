import Link from 'next/link';
import Image from 'next/image';
import client from '@/lib/sanity/client';
import { ministriesQuery, pageContentQuery } from '@/lib/sanity/queries';
import { urlFor } from '@/lib/sanity/client';
import PortableText from '@/components/PortableText';

export default async function Ministries() {
  let ministries: any[] = [];
  let pageContent: any = null;
  
  try {
    if (process.env.NEXT_PUBLIC_SANITY_PROJECT_ID && process.env.NEXT_PUBLIC_SANITY_PROJECT_ID !== 'dummy') {
      [ministries, pageContent] = await Promise.all([
        client.fetch(ministriesQuery),
        client.fetch(pageContentQuery, { page: 'ministries' }),
      ]);
    }
  } catch (error) {
    console.error('Error fetching ministries:', error);
  }

  const title = pageContent?.title || 'Ministries';
  const description = pageContent?.description || 'Find a Group & Get Involved. We have various ministries for all ages and interests.';

  // Fallback ministries if none in Sanity
  const defaultMinistries = [
    {
      title: 'Children\'s Ministry',
      description: 'A safe and fun environment for children to learn about Jesus.',
      icon: '👶',
    },
    {
      title: 'Youth Group',
      description: 'Connecting teens with each other and with God through fellowship and worship.',
      icon: '🎒',
    },
    {
      title: 'Small Groups',
      description: 'Join a small group to grow deeper in faith and build meaningful relationships.',
      icon: '👥',
    },
    {
      title: 'Women\'s Ministry',
      description: 'Encouraging and supporting women in their spiritual journey.',
      icon: '💪',
    },
    {
      title: 'Men\'s Ministry',
      description: 'Building strong men of faith through fellowship and accountability.',
      icon: '🙏',
    },
    {
      title: 'Outreach',
      description: 'Making a difference in our community through service and love.',
      icon: '❤️',
    },
  ];

  const displayMinistries = ministries.length > 0 ? ministries : defaultMinistries;

  return (
    <div className="container mx-auto px-4 py-20">
      <h1 className="mb-4 text-5xl font-bold text-gray-800 text-center">{title}</h1>
      <p className="mb-12 text-center text-lg text-gray-600 max-w-2xl mx-auto">{description}</p>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {displayMinistries.map((ministry, index) => (
          <div
            key={ministry._id || index}
            className="bg-white rounded-lg border border-gray-200 p-6 shadow-md hover:shadow-lg transition-shadow"
          >
            {ministry.image && (
              <div className="mb-4 aspect-video overflow-hidden rounded-lg">
                <Image
                  src={urlFor(ministry.image).width(800).height(450).url()}
                  alt={ministry.title}
                  width={800}
                  height={450}
                  className="h-full w-full object-cover"
                />
              </div>
            )}
            <div className="mb-4 text-4xl">{ministry.icon || '🙏'}</div>
            <h2 className="mb-2 text-xl font-semibold text-gray-800">{ministry.title}</h2>
            <p className="mb-4 text-gray-600">{ministry.description}</p>
            {ministry.content && ministry.content.length > 0 && (
              <div className="mb-4">
                <PortableText content={ministry.content} />
              </div>
            )}
            <Link
              href={ministry.slug ? `/ministries/${ministry.slug.current}` : '/contact'}
              className="inline-block rounded-lg bg-[#b8860b] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#9a7209]"
            >
              Learn More
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
