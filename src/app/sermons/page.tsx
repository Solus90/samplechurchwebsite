import Link from 'next/link';
import Image from 'next/image';
import client from '@/lib/sanity/client';
import { sermonsQuery, pageContentQuery } from '@/lib/sanity/queries';
import { urlFor } from '@/lib/sanity/client';

export default async function Sermons() {
  let sermons: any[] = [];
  let pageContent: any = null;
  
  try {
    if (process.env.NEXT_PUBLIC_SANITY_PROJECT_ID && process.env.NEXT_PUBLIC_SANITY_PROJECT_ID !== 'dummy') {
      [sermons, pageContent] = await Promise.all([
        client.fetch(sermonsQuery),
        client.fetch(pageContentQuery, { page: 'sermons' }),
      ]);
    }
  } catch (error) {
    console.error('Error fetching sermons:', error);
  }

  const title = pageContent?.title || 'Sermons';
  const description = pageContent?.description || 'Welcome to our sermon archive. Watch and listen to our latest messages and explore previous sermons from our church.';

  return (
    <div className="container mx-auto px-4 py-20">
      <div className="max-w-3xl mx-auto">
        <h1 className="mb-8 text-5xl font-bold text-gray-800">{title}</h1>
        <p className="text-lg text-gray-600 mb-6">{description}</p>
        <div className="space-y-8">
          {sermons.length > 0 ? (
            sermons.map((sermon) => (
              <div key={sermon._id} className="bg-white rounded-lg border border-gray-200 p-6 shadow-md hover:shadow-lg transition-shadow">
                {sermon.image && (
                  <div className="mb-4 aspect-video bg-gray-100 rounded-lg overflow-hidden">
                    <Image
                      src={urlFor(sermon.image).width(800).height(450).url()}
                      alt={sermon.title}
                      width={800}
                      height={450}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
                {!sermon.image && sermon.youtubeVideoId && (
                  <div className="mb-4 aspect-video bg-gray-100 rounded-lg overflow-hidden">
                    <iframe
                      className="w-full h-full"
                      src={`https://www.youtube.com/embed/${sermon.youtubeVideoId}`}
                      title={sermon.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                )}
                {!sermon.image && !sermon.youtubeVideoId && (
                  <div className="mb-4 aspect-video bg-gray-100 rounded-lg overflow-hidden">
                    <div className="flex items-center justify-center h-full text-gray-400">
                      <svg className="h-16 w-16" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                )}
                <h2 className="mb-2 text-2xl font-semibold text-gray-800">{sermon.title}</h2>
                {sermon.pastor && (
                  <p className="mb-2 text-sm text-gray-500">By {sermon.pastor}</p>
                )}
                {sermon.date && (
                  <p className="mb-2 text-sm text-gray-500">
                    {new Date(sermon.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                )}
                {sermon.description && (
                  <p className="mb-4 text-gray-600">{sermon.description}</p>
                )}
                {(sermon.youtubeVideoId || sermon.videoUrl) && (
                  <Link
                    href={sermon.videoUrl || `https://www.youtube.com/watch?v=${sermon.youtubeVideoId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block rounded-lg bg-[#b8860b] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#9a7209]"
                  >
                    Watch Now
                  </Link>
                )}
              </div>
            ))
          ) : (
            <p className="text-center text-gray-600">
              More sermons coming soon. Check back regularly for new content!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
