import client from '@/lib/sanity/client';
import { pageContentQuery } from '@/lib/sanity/queries';
import PortableText from '@/components/PortableText';

export default async function About() {
  let pageContent: any = null;
  
  try {
    if (process.env.NEXT_PUBLIC_SANITY_PROJECT_ID && process.env.NEXT_PUBLIC_SANITY_PROJECT_ID !== 'dummy') {
      pageContent = await client.fetch(pageContentQuery, { page: 'about' });
    }
  } catch (error) {
    console.error('Error fetching about page content:', error);
  }

  const title = pageContent?.title || 'About Us';
  const description = pageContent?.description || 'Learn more about Grace Community Church';
  const content = pageContent?.content || [];

  return (
    <div className="container mx-auto px-4 py-20">
      <div className="max-w-3xl mx-auto">
        <h1 className="mb-8 text-5xl font-bold text-gray-800">{title}</h1>
        {description && (
          <p className="mb-8 text-lg text-gray-600">{description}</p>
        )}
        {content && content.length > 0 ? (
          <PortableText content={content} />
        ) : (
          <div className="prose prose-gray max-w-none">
            <p className="text-lg text-gray-600 mb-6">
              Welcome to Grace Community Church. We are a congregation dedicated to
              serving God and our community with love, compassion, and faith.
            </p>
            <h2 className="text-3xl font-semibold text-gray-800 mt-12 mb-4">Our Mission</h2>
            <p className="text-gray-600 mb-6">
              Our mission is to share the love of Christ, build a strong community
              of believers, and serve those in need. We strive to create an
              environment where everyone feels welcome and can grow in their faith.
            </p>
            <h2 className="text-3xl font-semibold text-gray-800 mt-12 mb-4">Our Values</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-600 mb-6">
              <li>Faith in God and His Word</li>
              <li>Love for one another</li>
              <li>Service to our community</li>
              <li>Growth in spiritual maturity</li>
              <li>Fellowship and unity</li>
            </ul>
            <h2 className="text-3xl font-semibold text-gray-800 mt-12 mb-4">Our History</h2>
            <p className="text-gray-600 mb-6">
              Founded in faith and built on the foundation of God's Word, our
              church has been serving the community for many years. We continue to
              grow and evolve while staying true to our core beliefs and mission.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
