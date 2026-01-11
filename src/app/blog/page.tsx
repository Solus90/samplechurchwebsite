import Link from 'next/link';
import Image from 'next/image';
import client from '@/lib/sanity/client';
import { blogPostsQuery, pageContentQuery } from '@/lib/sanity/queries';
import { urlFor } from '@/lib/sanity/client';
import ButtonWithColors from '@/components/ButtonWithColors';
import { getSiteSettings } from '@/lib/site-settings';
import { extractHexColor } from '@/lib/color-utils';

interface BlogPost {
  _id: string;
  title: string;
  slug: { current: string };
  author: string;
  excerpt?: string;
  featuredImage?: any;
  publishedAt: string;
  categories?: string[];
  textColors?: {
    headingColor?: string;
    bodyColor?: string;
    secondaryTextColor?: string;
  };
  readMoreButtonColors?: {
    buttonColor?: string;
    buttonHoverColor?: string;
    buttonTextColor?: string;
  };
}

export default async function Blog() {
  let blogPosts: BlogPost[] = [];
  let pageContent: any = null;
  const settings = await getSiteSettings();
  
  try {
    if (process.env.NEXT_PUBLIC_SANITY_PROJECT_ID && process.env.NEXT_PUBLIC_SANITY_PROJECT_ID !== 'dummy') {
      [blogPosts, pageContent] = await Promise.all([
        client.fetch(blogPostsQuery),
        client.fetch(pageContentQuery, { page: 'blog' }),
      ]);
    }
  } catch (error) {
    console.error('Error fetching blog posts:', error);
  }

  const title = pageContent?.title || 'Blog';
  const description = pageContent?.description || 'Read inspiring articles and reflections from our pastors and church community.';

  return (
    <div className="container mx-auto px-4 py-20">
      <div className="mb-12 text-center">
        <h1 className="mb-4 text-5xl font-bold" style={{ color: 'var(--color-text-primary)' }}>
          {title}
        </h1>
        {description && (
          <p className="mx-auto max-w-2xl text-lg" style={{ color: 'var(--color-text-secondary)' }}>
            {description}
          </p>
        )}
      </div>

      {blogPosts.length > 0 ? (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <article
              key={post._id}
              className="group bg-white rounded-lg border border-gray-200 overflow-hidden shadow-md hover:shadow-lg transition-shadow"
            >
              {post.featuredImage && (
                <Link href={`/blog/${post.slug.current}`}>
                  <div className="relative h-48 w-full overflow-hidden">
                    <Image
                      src={urlFor(post.featuredImage).width(800).height(450).url()}
                      alt={post.title}
                      width={800}
                      height={450}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                </Link>
              )}
              <div className="p-6">
                {post.categories && post.categories.length > 0 && (
                  <div className="mb-2 flex flex-wrap gap-2">
                    {post.categories.map((category, index) => (
                      <span
                        key={index}
                        className="rounded-full px-3 py-1 text-xs font-medium"
                        style={{
                          backgroundColor: 'var(--color-primary-button)',
                          color: 'white',
                          opacity: 0.8,
                        }}
                      >
                        {category}
                      </span>
                    ))}
                  </div>
                )}
                <h2 className="mb-2 text-2xl font-semibold" style={{ color: 'var(--color-text-primary)' }}>
                  <Link
                    href={`/blog/${post.slug.current}`}
                    className="transition-colors hover:opacity-80"
                    style={{ color: 'var(--color-text-primary)' }}
                  >
                    {post.title}
                  </Link>
                </h2>
                <div className="mb-4 flex items-center gap-2 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                  <span>{post.author}</span>
                  <span>•</span>
                  <time dateTime={post.publishedAt}>
                    {new Date(post.publishedAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </time>
                </div>
                {post.excerpt && (
                  <p className="mb-4" style={{ color: 'var(--color-text-secondary)' }}>
                    {post.excerpt}
                  </p>
                )}
                <ButtonWithColors
                  href={`/blog/${post.slug.current}`}
                  size="sm"
                  variant="text"
                  colorOverrides={post.readMoreButtonColors}
                  defaultColor={settings.colors.primaryButton}
                  defaultHoverColor={settings.colors.primaryButtonHover}
                  defaultTextColor={settings.colors.primaryButton}
                >
                  Read More →
                </ButtonWithColors>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="py-20 text-center">
          <p style={{ color: 'var(--color-text-secondary)' }}>
            No blog posts yet. Check back soon for inspiring articles from our pastors!
          </p>
        </div>
      )}
    </div>
  );
}
